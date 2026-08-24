const players = [
    { id: '30781', name: 'Moataz' },
    { id: '17519', name: 'Alsb3' },
    { id: '32785', name: 'Lieth (lieth8370)' },
    { id: '98739', name: 'Tobi' },
    { id: '98743', name: 'RN' },
    { id: '68082', name: 'EVIN' },
    { id: '30444', name: 'Alsuhli' },
    { id: '12904', name: 'LEO' },
    { id: '42439', name: 'GENTL' },
    { id: '29891', name: '3bdo' },
    { id: '30779', name: 'Memati' },
    { id: '23988', name: 'WRS' }
];

document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('id-list');
    const toast = document.getElementById('toast');
    let toastTimeout;

    // Generate list items with animation delay
    players.forEach((player, index) => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.title = 'Click to copy ID';
        // Add a smooth staggered entrance animation
        item.style.animation = `fadeInUp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards ${index * 0.08}s`;
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        
        // Icon (crosshairs)
        const iconDiv = document.createElement('div');
        iconDiv.className = 'icon-col';
        iconDiv.innerHTML = '<i class="fa-solid fa-crosshairs"></i>';
        
        // ID
        const idDiv = document.createElement('div');
        idDiv.className = 'id-col';
        idDiv.textContent = player.id;
        
        // Divider
        const divider = document.createElement('div');
        divider.className = 'divider';
        
        // Name
        const nameDiv = document.createElement('div');
        nameDiv.className = 'name-col';
        nameDiv.textContent = player.name;

        // Copy Icon (appears on hover)
        const copyIconDiv = document.createElement('div');
        copyIconDiv.className = 'copy-icon';
        copyIconDiv.innerHTML = '<i class="fa-regular fa-copy"></i>';
        
        // Assemble
        item.appendChild(iconDiv);
        item.appendChild(idDiv);
        item.appendChild(divider);
        item.appendChild(nameDiv);
        item.appendChild(copyIconDiv);
        
        // Add click event for copying ID
        item.addEventListener('click', () => {
            copyToClipboard(player.id);
            showToast(`ID ${player.id} Copied Successfully!`);
            
            // Visual feedback on the icon
            copyIconDiv.innerHTML = '<i class="fa-solid fa-check"></i>';
            setTimeout(() => {
                copyIconDiv.innerHTML = '<i class="fa-regular fa-copy"></i>';
            }, 2000);
        });
        
        listContainer.appendChild(item);
    });

    // Add keyframe animation dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).catch(err => {
                console.error('Failed to copy: ', err);
                fallbackCopyTextToClipboard(text);
            });
        } else {
            fallbackCopyTextToClipboard(text);
        }
    }

    function fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            document.execCommand('copy');
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
        }

        document.body.removeChild(textArea);
    }

    function showToast(message) {
        toast.querySelector('span').textContent = message;
        toast.classList.add('show');
        
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }
});
