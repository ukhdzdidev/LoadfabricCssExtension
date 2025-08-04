import { BaseApplicationCustomizer } from '@microsoft/sp-application-base';

export default class LoadFabricCssApplicationCustomizer extends BaseApplicationCustomizer<{}> {
  // public onInit(): Promise<void> {
  //   console.log("🟡 Extension geladen (onInit)");

  //   const url = window.location.href.toLowerCase();

  //   const isTargetPage =
  //     url.includes("/sites/zdi-portal/sitepages/testschulungen.aspx") ||
  //     url.includes("/sites/zdi-portal/sitepages/it-schulungen.aspx");

  //   if (isTargetPage) {
  //     console.log("🟢 Zielseite erkannt → Fabric CSS wird geladen");

  //     const cssLink = document.createElement("link");
  //     cssLink.rel = "stylesheet";
  //     cssLink.href = "/sites/ZDI-Portal/SiteAssets/css/fabric.min.css"; // oder dein CDN-Link
  //     cssLink.onload = () => console.log("✅ Fabric CSS erfolgreich geladen");
  //     cssLink.onerror = () => console.error("❌ Fehler beim Laden von Fabric CSS");

  //     document.head.appendChild(cssLink);
  //   } else {
  //     console.log("⚪ Nicht auf einer Zielseite → keine Aktion");
  //   }

  //   return Promise.resolve();
  // }

  public onInit(): Promise<void> {
    console.log("🟡 Extension geladen (onInit)");
  
    const url = window.location.href.toLowerCase();
  
    const isStartseite = url === "https://meduniheidelbergde.sharepoint.com/sites/zdi-portal";
    const isTestSchulungsseite = url.includes("/sitepages/testschulungen.aspx");
    const isItSchulungsseite = url.includes("/sitepages/it-schulungen.aspx");
  
    if (isTestSchulungsseite || isItSchulungsseite) {
      console.log("🟢 Zielseite erkannt → vollständige Fabric CSS wird geladen");
  
      const cssLink = document.createElement("link");
      cssLink.rel = "stylesheet";
      cssLink.href = "/sites/ZDI-Portal/SiteAssets/css/fabric.min.css";
      cssLink.onload = () => console.log("✅ Fabric CSS erfolgreich geladen");
      cssLink.onerror = () => console.error("❌ Fehler beim Laden von Fabric CSS");
  
      document.head.appendChild(cssLink);
  
    } else if (isStartseite) {
      console.log("🟢 Startseite erkannt → benutzerdefiniertes CSS wird geladen");
  
      const style = document.createElement('style');
      style.innerHTML = `
  /* Gesamtcontainer */
  .ms-Grid.ansprechpartnerWidget_d182c6e1 {
    max-width: 340px;
    margin: 0 auto;
    padding: 0;
    font-family: "Segoe UI", sans-serif;
    box-sizing: border-box;
    text-align: left;
  }
  /* Titel */
  .contactDepartmentAnzeigename_d182c6e1 {
    font-size: 16px;
    font-weight: 600;
    color: #202020;
    margin: 0 0 6px 0;
    padding: 0;
  }
  /* Beschreibung (z. B. ZDI) */
  .contactDepartmentDescription_d182c6e1 {
    font-size: 13px;
    margin: 0 0 6px 0;
    padding: 0;
    color: #333;
  }
  /* Links: E-Mail & Telefon */
  .informationContainer_d182c6e1 {
    margin: 0 0 4px 0;
    padding: 0;
  }
  .informationContainer_d182c6e1 a.ms-Link {
    display: inline-flex;
    align-items: center;
    color: #004b6b;
    font-weight: normal;
    text-decoration: none;
    margin: 0 0 2px 0;
    font-size: 14px;
    flex-wrap: wrap;
    padding: 0;
  }
  .informationContainer_d182c6e1 a.ms-Link:hover {
    text-decoration: underline;
  }
  /* Icons */
  .informationContainer_d182c6e1 i.ms-Icon {
    font-size: 16px;
    margin-right: 5px;
    color: #004b6b;
  }
  /* Dropdown-Feld */
  .ms-Dropdown {
    width: 100%;
    font-size: 13px;
    border: 1px solid #bbb;
    border-radius: 2px;
    margin: 0;
    padding: 0;
    box-shadow: none;
  }
  /* Kein Abstand nach unten zum nächsten Element */
  .ms-Grid.ansprechpartnerWidget_d182c6e1:last-child {
    margin-bottom: 0 !important;
  }
  `;
      document.head.appendChild(style);
  
    } else {
      console.log("⚪ Keine Aktion (nicht auf Zielseite)");
    }
  
    return Promise.resolve();
  }
  
  
}
