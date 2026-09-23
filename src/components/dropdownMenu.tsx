import { Menu, MenuButton, MenuList, MenuItem, Button } from "@chakra-ui/react";
import { ChevronDownIcon } from "@chakra-ui/icons";

type DropDownMenuProps = {
  text: string;
  options: string[];
};

const DropDownMenu = ({ text, options }: DropDownMenuProps) => {
  return (
    <Menu>
      <MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
        {text}
      </MenuButton>

      <MenuList maxH="200px" overflowY="auto">
        {options.map((option) => (
          <MenuItem key={option}>{option}</MenuItem>
        ))}
      </MenuList>
    </Menu>
  );
};

export default DropDownMenu;
