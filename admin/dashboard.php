<?php
require_once 'auth.php';
requireLogin();

$productsFile = __DIR__ . '/../public/data/products.json';
$products = json_decode(file_get_contents($productsFile), true) ?? [];

$message = '';

// Handle CRUD operations
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    
    if ($action === 'add' || $action === 'edit') {
        $id = $_POST['id'] ?? strtolower(str_replace(' ', '-', $_POST['name']));
        $newProduct = [
            'id' => $id,
            'name' => $_POST['name'],
            'type' => $_POST['type'], // Updated key from category to match JSON
            'format' => $_POST['format'], // Updated key from volume_ml to format
            'abv' => $_POST['abv'] . (strpos($_POST['abv'], '%') === false ? '%' : ''),
            'description' => $_POST['description'],
            'image' => $_POST['image'],
            'active' => isset($_POST['active']),
            'pairing' => $_POST['pairing'] ?? ''
        ];

        if ($action === 'add') {
            $products[] = $newProduct;
            $message = 'Producto agregado.';
        } else {
            foreach ($products as &$p) {
                if ($p['id'] === $id) {
                    $p = $newProduct;
                    break;
                }
            }
            $message = 'Producto actualizado.';
        }
    } elseif ($action === 'delete') {
        $idBase = $_POST['id'];
        $products = array_filter($products, function($p) use ($idBase) {
            return $p['id'] !== $idBase;
        });
        $products = array_values($products); // Reindex
        $message = 'Producto eliminado.';
    }

    file_put_contents($productsFile, json_encode($products, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Senshin Dashboard</title>
    <style>
        body { font-family: sans-serif; background: #f4f4f4; padding: 20px; }
        .container { max-width: 1000px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 10px; border-bottom: 1px solid #eee; }
        .btn { padding: 5px 10px; border: none; cursor: pointer; border-radius: 4px; }
        .btn-green { background: #2ecc71; color: white; }
        .btn-red { background: #e74c3c; color: white; }
        .btn-blue { background: #3498db; color: white; }
        .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); }
        .modal-content { background: white; width: 500px; margin: 50px auto; padding: 20px; border-radius: 8px; }
        .form-group { margin-bottom: 15px; }
        .form-group label { display: block; margin-bottom: 5px; }
        .form-group input, .form-group textarea { width: 100%; padding: 8px; box-sizing: border-box; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Panel de Administración</h1>
            <div>
                <span>Hola, administrador</span>
                <a href="logout.php" class="btn btn-red" style="text-decoration: none; margin-left: 10px;">Salir</a>
            </div>
        </div>

        <?php if ($message): ?>
            <div style="background: #d4edda; color: #155724; padding: 10px; margin-bottom: 20px; border-radius: 4px;">
                <?php echo $message; ?>
            </div>
        <?php endif; ?>

        <button class="btn btn-green" onclick="openModal('add')">Agregar Producto</button>

        <table>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Tipo</th>
                    <th>Formato</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($products as $p): ?>
                <tr>
                    <td><?php echo htmlspecialchars($p['name']); ?></td>
                    <td><?php echo htmlspecialchars($p['type'] ?? ''); ?></td>
                    <td><?php echo htmlspecialchars($p['format'] ?? ''); ?></td>
                    <td><?php echo isset($p['active']) && !$p['active'] ? 'Inactivo' : 'Activo'; ?></td>
                    <td>
                        <button class="btn btn-blue" onclick='openModal("edit", <?php echo json_encode($p); ?>)'>Editar</button>
                        <form method="POST" style="display:inline;" onsubmit="return confirm('¿Seguro?');">
                            <input type="hidden" name="action" value="delete">
                            <input type="hidden" name="id" value="<?php echo $p['id']; ?>">
                            <button type="submit" class="btn btn-red">X</button>
                        </form>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>

    <!-- Modal Form -->
    <div id="productModal" class="modal">
        <div class="modal-content">
            <h2 id="modalTitle">Producto</h2>
            <form method="POST" id="productForm">
                <input type="hidden" name="action" id="formAction">
                <input type="hidden" name="id" id="prodId">
                
                <div class="form-group">
                    <label>Nombre</label>
                    <input type="text" name="name" id="prodName" required>
                </div>
                <div class="form-group">
                    <label>Tipo (Sake, Gin, Whisky)</label>
                    <input type="text" name="type" id="prodType" required>
                </div>
                <div class="form-group">
                    <label>Formato (ej. 750ml)</label>
                    <input type="text" name="format" id="prodFormat" required>
                </div>
                <div class="form-group">
                    <label>ABV (ej. 15%)</label>
                    <input type="text" name="abv" id="prodAbv" required>
                </div>
                <div class="form-group">
                    <label>Imagen (URL relativa)</label>
                    <input type="text" name="image" id="prodImage" required value="/assets/images/placeholder_bottle.png">
                </div>
                <div class="form-group">
                    <label>Descripción</label>
                    <textarea name="description" id="prodDesc" rows="3"></textarea>
                </div>
                <div class="form-group">
                    <label>Maridaje</label>
                    <input type="text" name="pairing" id="prodPairing">
                </div>
                <div class="form-group">
                    <label>
                        <input type="checkbox" name="active" id="prodActive" checked> Activo
                    </label>
                </div>
                
                <button type="submit" class="btn btn-green">Guardar</button>
                <button type="button" class="btn btn-red" onclick="closeModal()">Cancelar</button>
            </form>
        </div>
    </div>

    <script>
        function openModal(mode, product = null) {
            document.getElementById('productModal').style.display = 'block';
            document.getElementById('formAction').value = mode;
            document.getElementById('modalTitle').innerText = mode === 'add' ? 'Agregar Producto' : 'Editar Producto';

            if (mode === 'edit' && product) {
                document.getElementById('prodId').value = product.id;
                document.getElementById('prodName').value = product.name;
                document.getElementById('prodType').value = product.type;
                document.getElementById('prodFormat').value = product.format;
                document.getElementById('prodAbv').value = product.abv;
                document.getElementById('prodImage').value = product.image;
                document.getElementById('prodDesc').value = product.description;
                document.getElementById('prodPairing').value = product.pairing || '';
                document.getElementById('prodActive').checked = product.active !== false; // Default true if undefined
            } else {
                document.getElementById('productForm').reset();
                document.getElementById('formAction').value = 'add';
                document.getElementById('prodActive').checked = true;
            }
        }

        function closeModal() {
            document.getElementById('productModal').style.display = 'none';
        }

        window.onclick = function(event) {
            if (event.target == document.getElementById('productModal')) {
                closeModal();
            }
        }
    </script>
</body>
</html>
