/*!
 * Copyright (C) Microsoft Corporation. All rights reserved.
 * This file is auto-generated. Do not modify it manually.
 * Changes to this file may be overwritten.
 */
//se modifico por el error api-5fpowerapp_5f088735039f183478_5fa51f30cb84bb4265
export const dataSourcesInfo = {
  "api_5fpowerapp_5f088735039f183478_5fa51f30cb84bb4265": {
    "tableId": "",
    "version": "",
    "primaryKey": "",
    "dataSourceType": "Connector",
    "apis": {
      "PostSaludo": {
        "path": "/{connectionId}/powerapps/",
        "method": "POST",
        "parameters": [
          {
            "name": "connectionId",
            "in": "path",
            "required": true,
            "type": "string"
          },
          {
            "name": "Content-Type",
            "in": "header",
            "required": false,
            "type": "string"
          },
          {
            "name": "body",
            "in": "body",
            "required": false,
            "type": "object"
          }
        ],
        "responseInfo": {
          "100": {
            "type": "object"
          },
          "default": {
            "type": "object"
          }
        }
      }
    }
  },
  "a556c092_f4e4_4449_a64f_4ba8c54492dc_sp": {
    "tableId": "",
    "version": "v2",
    "primaryKey": "",
    "dataSourceType": "Connector",
    "apis": {
      "SP_TRAER_CLIENTES": {
        "path": "/dbo.SP_TRAER_CLIENTES",
        "method": "POST",
        "parameters": []
      }
    }
  },
  "c36d1d29_1442_4fd3_976b_a897df0a2702_sp": {
    "tableId": "",
    "version": "v2",
    "primaryKey": "",
    "dataSourceType": "Connector",
    "apis": {
      "SP_TRAER_CLIENTES": {
        "path": "/dbo.SP_TRAER_CLIENTES",
        "method": "POST",
        "parameters": []
      }
    }
  }
};
