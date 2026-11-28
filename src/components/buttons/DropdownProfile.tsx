import {
  Avatar,
  Dropdown,
  ListSubheader,
  Menu,
  MenuButton,
  MenuItem,
} from '@mui/joy';

export function DropdownProfile({
  userPic,
  userName,
  signOut,
}: {
  userPic: string | undefined;
  userName: string;
  signOut: () => void;
}) {
  const [name, lastName] = userName.trim().split(/\s+/);
  const displayName = lastName ? `${name} ${lastName.charAt(0)}.` : name;

  return (
    <Dropdown>
      <MenuButton
        color="neutral"
        variant="plain"
        startDecorator={
          <Avatar src={userPic} size="sm">
            {name.charAt(0)}
          </Avatar>
        }
      >
        {name}
      </MenuButton>
      <Menu placement="bottom-end" variant="outlined">
        <ListSubheader>{displayName}</ListSubheader>
        <MenuItem onClick={signOut}>Sign out</MenuItem>
      </Menu>
    </Dropdown>
  );
}
