import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box, Tabs, Tab } from '@mui/material';
import { theme } from './shared/theme/Theme/theme';
import { QueryProvider } from './shared/providers/QueryProvider/QueryProvider';
import { PageLayout } from './shared/components/PageLayout/PageLayout';
import { NetworkSelector } from './features/networks/NetworkSelector/NetworkSelector';
import { DevicesPage } from './features/devices/DevicesPage/DevicesPage';
import { RulesPage } from './features/rules/RulesPage/RulesPage';
import { CreateRuleDialog } from './features/devices/CreateRuleDialog/CreateRuleDialog';
import { sx } from './App.sx';

function App() {
  const [selectedNetworkId, setSelectedNetworkId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState(0);
  const [createRuleDialog, setCreateRuleDialog] = useState(false);
  const [selectedDeviceIds, setSelectedDeviceIds] = useState<string[]>([]);

  const handleCreateRule = (deviceIds: string[]) => {
    setSelectedDeviceIds(deviceIds);
    setCreateRuleDialog(true);
  };

  const handleCreateRuleClose = () => {
    setCreateRuleDialog(false);
    setSelectedDeviceIds([]);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryProvider>
        <BrowserRouter>
          <PageLayout>
          <Box sx={sx.container}>
            <Box sx={sx.networkSelector}>
              <NetworkSelector
                value={selectedNetworkId}
                onChange={setSelectedNetworkId}
              />
            </Box>

            <Box sx={sx.tabsContainer}>
              <Tabs value={currentTab} onChange={(_, newValue) => setCurrentTab(newValue)}>
                <Tab label="Devices" sx={sx.tab} />
                <Tab label="Rules" sx={sx.tab} />
              </Tabs>
            </Box>

            <Box sx={sx.content}>
              {currentTab === 0 && (
                <DevicesPage
                  networkId={selectedNetworkId}
                  onCreateRule={handleCreateRule}
                />
              )}
              {currentTab === 1 && <RulesPage networkId={selectedNetworkId} />}
            </Box>
          </Box>

          {selectedNetworkId && (
            <CreateRuleDialog
              open={createRuleDialog}
              networkId={selectedNetworkId}
              deviceIds={selectedDeviceIds}
              onClose={handleCreateRuleClose}
              onSave={handleCreateRuleClose}
            />
          )}
          </PageLayout>
        </BrowserRouter>
      </QueryProvider>
    </ThemeProvider>
  );
}

export default App;
