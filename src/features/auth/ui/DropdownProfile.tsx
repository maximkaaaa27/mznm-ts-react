import { useState } from 'react';
import { AppDialog } from '@/shared/ui';
import { signOutOfAccount } from '../api/sessionActions';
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
}: {
  userPic: string | undefined;
  userName: string;
}) {
  const [failed, setFailed] = useState(false);
  const [name, lastName] = userName.trim().split(/\s+/);
  const displayName = lastName ? `${name} ${lastName.charAt(0)}.` : name;

  return (
    <>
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
          <MenuItem
            onClick={() => {
              void signOutOfAccount().catch(() => setFailed(true));
            }}
          >
            Выйти
          </MenuItem>
        </Menu>
      </Dropdown>
      <AppDialog
        open={failed}
        onClose={() => setFailed(false)}
        title="Не удалось выйти"
      >
        <p>Попробуйте ещё раз.</p>
      </AppDialog>
    </>
  );
}
