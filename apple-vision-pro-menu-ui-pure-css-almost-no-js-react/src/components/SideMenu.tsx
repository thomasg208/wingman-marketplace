import { MENU_ITEMS } from '../data/menuData';
import { useVisionStore } from '../store/useVisionStore';
import { useChatStore } from '../store/useChatStore';
import type { Mode } from '../visionTypes';

const SideMenu: React.FC = () => {
  const { mode, setMode } = useVisionStore();
  const { openChat } = useChatStore();

  const handleMenuItemClick = (itemId: Mode) => {
    setMode(itemId);
    // Explicitly open chat panel ONLY when the Intelligence icon is clicked
    if (itemId === 'intelligence') {
      openChat();
    }
  };

  return (
    <div className="side-menu-wrapper" data-testid="sidebar">
      <ul className="side-menu glass-window">
        {MENU_ITEMS.map((item, index) => (
          <li
            key={item.id}
            className={`side-menu-item ${mode === item.id ? 'active' : ''}`}
            onClick={() => handleMenuItemClick(item.id)}
            data-testid={item.id === 'intelligence' ? "sidebar-chat-btn" : undefined}
          >
            <i className={`bi ${item.icon}`}></i>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SideMenu;
