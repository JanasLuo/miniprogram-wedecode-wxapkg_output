$gwx_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_34 || [];
function gz$gwx_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'refuel']],[3,'id']],[[6],[[7],[3,'wash']],[3,'id']]])
Z([[6],[[7],[3,'refuel']],[3,'id']])
Z([[6],[[7],[3,'wash']],[3,'id']])
Z([3,'navToWashShop'])
Z([3,'body'])
Z([[6],[[7],[3,'wash']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_34=true;
var x=['./modules/car/components/nearby/nearby.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_34_1()
var h5L=_v()
_(r,h5L)
if(_oz(z,0,e,s,gg)){h5L.wxVkey=1
var o6L=_n('view')
var c7L=_v()
_(o6L,c7L)
if(_oz(z,1,e,s,gg)){c7L.wxVkey=1
}
var o8L=_v()
_(o6L,o8L)
if(_oz(z,2,e,s,gg)){o8L.wxVkey=1
var l9L=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var a0L=_v()
_(l9L,a0L)
if(_oz(z,5,e,s,gg)){a0L.wxVkey=1
}
a0L.wxXCkey=1
_(o8L,l9L)
}
c7L.wxXCkey=1
o8L.wxXCkey=1
_(h5L,o6L)
}
h5L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/nearby/nearby.wxml'] = [$gwx_XC_34, './modules/car/components/nearby/nearby.wxml'];else __wxAppCode__['modules/car/components/nearby/nearby.wxml'] = $gwx_XC_34( './modules/car/components/nearby/nearby.wxml' );
	;__wxRoute = "modules/car/components/nearby/nearby";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/nearby/nearby.js";define("modules/car/components/nearby/nearby.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=r();if(t&&t.has(e))return t.get(e);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var s=n?Object.getOwnPropertyDescriptor(e,o):null;s&&(s.get||s.set)?Object.defineProperty(a,o,s):a[o]=e[o]}a.default=e,t&&t.set(e,a);return a}(require("./entity"));function r(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return r=function(){return e},e}var o=getApp({allowDefault:!0}).tms.getEnvInfo().client;Component({properties:{display:{type:Number,value:-1,observer:function(e,t){e!==t&&this.render(e)}}},data:{appName:o,refuel:{title:"附近加油站",id:"",imageUrl:"",name:"",eta:"",tag:"",fuelName:"",price:"",discount:"",desc:""},wash:{title:"附近洗车店",id:"",imageUrl:"",name:"",eta:"",tag:"",price:"",discount:"",desc:""}},methods:{render:function(e){var r=this;return a(t.default.mark((function o(){var s,i,c,u,d,p,l;return t.default.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(-1!==e){o.next=2;break}return o.abrupt("return");case 2:if(0!==e){o.next=5;break}return r.setData({"wash.id":null,"refuel.id":null}),o.abrupt("return");case 5:return o.prev=5,o.next=8,n.locationManager.getLocationDetail();case 8:s=o.sent,r.triggerEvent("getLocationSuccess"),o.next=18;break;case 12:return o.prev=12,o.t0=o.catch(5),console.log("附近：定位失败，",o.t0),n.RTLOG.info("附近：定位失败，".concat(JSON.stringify(o.t0))),n.locationManager.onLocStatusChange(a(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.render(r.data.display);case 1:case"end":return e.stop()}}),e)})))),o.abrupt("return");case 18:if(i=s.longitude.toFixed(6),c=s.latitude.toFixed(6),1!==e){o.next=27;break}return o.next=23,n.renderRefuel(i,c);case 23:u=o.sent,r.setData({refuel:u,"wash.id":null}),o.next=42;break;case 27:if(2!==e){o.next=34;break}return o.next=30,n.formatWashData(i,c);case 30:d=o.sent,r.setData({wash:d,"refuel.id":null}),o.next=42;break;case 34:if(3!==e){o.next=42;break}return o.next=37,n.formatWashData(i,c);case 37:return p=o.sent,o.next=40,n.renderRefuel(i,c);case 40:l=o.sent,r.setData({refuel:l,wash:p});case 42:case"end":return o.stop()}}),o,null,[[5,12]])})))()},navToStation:function(){var e=this.data.refuel,t=e.id,a=e.fuelName,n=e.price,r="from=sceneCard&id=".concat(t,"&defaultFuel=").concat(a,"&price=").concat(n);this.openEmbeddedSinanMp("/modules/refuel/pages/station/station",r)},navToStations:function(){this.openEmbeddedSinanMp("/modules/refuel/pages/stations/stations","from=sceneCard")},navToWashShop:function(){var e="from=sceneCard&shopId=".concat(this.data.wash.id,"&carType=0");this.openEmbeddedSinanMp("/modules/wash/storeschema/pages/homepage/homepage",e)},navToWashShops:function(){this.openEmbeddedSinanMp("/modules/wash/storeschema/pages/list/list","from=sceneCard")},openEmbeddedSinanMp:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=this.data.appName;"mycar"===a&&wx.openEmbeddedMiniProgram?wx.openEmbeddedMiniProgram({appId:"wx65cc950f42e8fff1",path:"".concat(e,"?").concat(t,"&from=mycarV2")}):wx.navigateTo({url:"".concat(e,"?").concat(t)})}},tmsAutoReport:!0,tmsReportEvents:[{name:"navToStations",type:"bind:tap"},{name:"navToStation",type:"bind:tap"},{name:"navToWashShops",type:"bind:tap"},{name:"navToWashShop",type:"bind:tap"}],tmsComponentName:"nearby"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/nearby/nearby.js'});require("modules/car/components/nearby/nearby.js");