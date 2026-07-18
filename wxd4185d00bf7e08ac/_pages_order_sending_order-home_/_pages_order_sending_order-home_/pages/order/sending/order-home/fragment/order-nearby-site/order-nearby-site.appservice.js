$gwx24_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_27 || [];
function gz$gwx24_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-warpper item-class order-nearby-site'])
Z([[6],[[7],[3,'sfSite']],[3,'name']])
Z([3,'site select'])
Z([3,'#FFFFFF'])
Z([3,'check'])
Z([3,'36'])
Z([3,'detail'])
Z([[6],[[7],[3,'sfSite']],[3,'isNearest']])
Z([[2,'&&'],[[6],[[7],[3,'sfSite']],[3,'storeTags']],[[6],[[6],[[7],[3,'sfSite']],[3,'storeTags']],[3,'length']]])
Z([[6],[[7],[3,'sfSite']],[3,'address']])
Z([[6],[[7],[3,'sfSite']],[3,'distance']])
Z([[6],[[7],[3,'sfSite']],[3,'serviceTime']])
Z([3,'icon'])
Z([3,'rgba(10, 15, 22, 0.4)'])
Z([3,'time-circle'])
Z([3,'32'])
Z([3,'viewOnMap'])
Z([3,'chevron-right'])
Z([3,'#0A0F16'])
Z(z[17])
Z(z[15])
Z([3,'viewSfSite'])
Z(z[13])
Z(z[17])
Z(z[15])
Z([[7],[3,'noNearbySiteTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_27=true;
var x=['./pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_27_1()
var fOL=_n('view')
_rz(z,fOL,'class',0,e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,1,e,s,gg)){cPL.wxVkey=1
var hQL=_n('view')
_rz(z,hQL,'class',2,e,s,gg)
var oRL=_mz(z,'svg',['color',3,'icon',1,'size',2],[],e,s,gg)
_(hQL,oRL)
var cSL=_n('view')
_rz(z,cSL,'class',6,e,s,gg)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,7,e,s,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(cSL,lUL)
if(_oz(z,8,e,s,gg)){lUL.wxVkey=1
}
var aVL=_v()
_(cSL,aVL)
if(_oz(z,9,e,s,gg)){aVL.wxVkey=1
var eXL=_v()
_(aVL,eXL)
if(_oz(z,10,e,s,gg)){eXL.wxVkey=1
}
eXL.wxXCkey=1
}
var tWL=_v()
_(cSL,tWL)
if(_oz(z,11,e,s,gg)){tWL.wxVkey=1
var bYL=_mz(z,'svg',['class',12,'color',1,'icon',2,'size',3],[],e,s,gg)
_(tWL,bYL)
}
oTL.wxXCkey=1
lUL.wxXCkey=1
aVL.wxXCkey=1
tWL.wxXCkey=1
tWL.wxXCkey=3
_(hQL,cSL)
var oZL=_mz(z,'svg',['bind:tap',16,'class',1,'color',2,'icon',3,'size',4],[],e,s,gg)
_(hQL,oZL)
_(cPL,hQL)
var x1L=_mz(z,'svg',['bind:tap',21,'color',1,'icon',2,'size',3],[],e,s,gg)
_(cPL,x1L)
}
else if(_oz(z,25,e,s,gg)){cPL.wxVkey=2
}
cPL.wxXCkey=1
cPL.wxXCkey=3
_(r,fOL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_27";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.wxml'] = [$gwx24_XC_27, './pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.wxml'];else __wxAppCode__['pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.wxml'] = $gwx24_XC_27( './pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.wxml' );
	;__wxRoute = "pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.js";define("pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../../../../config/hosts.js"),s=require("../../../../../../constants/common/index.js"),t=require("../../../../../../constants/event-tracking/index.js"),n=require("../../../../../../constants/event-tracking/sensors-event/event-name-map.js"),o=require("../../../../../../static/libs/wx-app-redux/connect.js"),i=require("../../../../../../utils/util.js"),a=(e=require("../../order-handler/index.js"))&&e.__esModule?e:{default:e},c=require("../../config.js"),S=require("../../../../../../business/common/sensors.js"),d=require("../../../../../../business/query/map.js");var E={externalClasses:["item-class","required-class"],properties:{},data:{imageCDNPath:r.imageCDNPath,STORE_TYPE:s.STORE_TYPE,EXPRESS_TYPE_MAP:s.EXPRESS_TYPE_MAP,logo:""},observers:{"sfSite.storeType":function(e){var t=new Map([[s.STORE_TYPE.SITE,"".concat(r.imageCDNPath,"order-nearby-service.png")],[s.STORE_TYPE.STATION,"".concat(r.imageCDNPath,"order-nearby-service.png")],[s.STORE_TYPE.SHOP,"".concat(r.imageCDNPath,"order-nearby-shop.png")],[s.STORE_TYPE.FC,"".concat(r.imageCDNPath,"order-nearby-fc.png")]]).get(e)||"".concat(r.imageCDNPath,"order-nearby-service.png");this.setData({logo:t})}},methods:{viewSfSite:function(e){(0,a.default)().$selfSend.viewSfSite(e,c.TO_SITE_LIST_SOURCE.RECOMMEND)},viewOnMap:function(){var e=(0,a.default)(),r=e.data.sfSite,s=r.latitude,o=r.longitude,i=r.name,c=void 0===i?"":i,E=r.address,m=void 0===E?"":E,u=(0,d.bd09togcj02)(o,s);wx.openLocation({longitude:u[0],latitude:u[1],name:c,address:m});var T=e.data.sfSite;(0,S.sensorsTrack)(n.SENSORS_EVENT_NAME.ORDER_SELF_SEND_LOCATION_CLICK,{service_type:t.SENSORS_SERVICE_TYPE_MAP.get(T&&T.storeType)||""})}}};(0,i.compose)(Component,(0,o.connectComponent)((function(e){return{isFromFcEntry:e.om.isFromFcEntry,isFromServiceEntry:e.om.isFromServiceEntry,sfSite:e.om.sfSite,noNearbySiteTip:e.om.noNearbySiteTip,sendLocationCode:e.om.sendAddress.locationCode,expressType:e.om.expressType}})))(E);
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.js'});require("pages/order/sending/order-home/fragment/order-nearby-site/order-nearby-site.js");