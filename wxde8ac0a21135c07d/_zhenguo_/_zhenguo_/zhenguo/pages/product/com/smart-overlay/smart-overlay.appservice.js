$gwx29_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_67 || [];
function gz$gwx29_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'selectedAdType']]]])
Z([[7],[3,'selectedAdData']])
Z([3,'onPickUp'])
Z([[7],[3,'formIdSource']])
Z([3,'detailpage'])
Z([[7],[3,'showKey']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_67=true;
var x=['./zhenguo/pages/product/com/smart-overlay/smart-overlay.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_67_1()
var t9N=_v()
_(r,t9N)
if(_oz(z,0,e,s,gg)){t9N.wxVkey=1
var e0N=_mz(z,'overlay',['adSlotData',1,'bind:pickup',1,'formIdSource',2,'pageName',3,'showKey',4],[],e,s,gg)
_(t9N,e0N)
}
t9N.wxXCkey=1
t9N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/smart-overlay/smart-overlay.wxml'] = [$gwx29_XC_67, './zhenguo/pages/product/com/smart-overlay/smart-overlay.wxml'];else __wxAppCode__['zhenguo/pages/product/com/smart-overlay/smart-overlay.wxml'] = $gwx29_XC_67( './zhenguo/pages/product/com/smart-overlay/smart-overlay.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/smart-overlay/smart-overlay";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/smart-overlay/smart-overlay.js";define("zhenguo/pages/product/com/smart-overlay/smart-overlay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,a=require("../../../../npm/apis/ad.js"),i=require("../../../../npm/core/wxnan.js");function d(){return(d=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e}).apply(this,arguments)}var s=(0,((e=require("../../../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e}).default)(),n={A:"__POPUP_INFO__",B:"__POPU_CONTACT_DETAIL"},r={1172:599,1173:2};t({properties:{pageShowTimes:{type:Number,default:0,observer:function(){this.data.justPickedA1Up&&this.data.adList.A&&this._canShow("A",2)&&(this._changeSelectedAd("A",2),this.setData({justPickedA1Up:!1}))}}},data:{formIdSource:71,justPickedA1Up:!1,selectedAdData:!1,showKey:"",selectedAdType:"",adList:{A:[],B:[]}},methods:{onPickUp:function(){this.setData({justPickedA1Up:"A1"===this.data.selectedAdType}),this._clearSelectedAd()},_changeSelectedAd:function(e,t){void 0===t&&(t=1),e&&this.data.adList[e]&&this.data.adList[e][t-1]&&this.setData({selectedAdData:this.data.adList[e][t-1],selectedAdType:e+t,showKey:n[e]})},_clearSelectedAd:function(){this.setData({selectedAdData:!1,selectedAdType:"",showKey:""})},_canShow:function(e,t){if(!e||!t)return!1;var a=n[e],d=this.data.adList[e]&&this.data.adList[e][t-1];if(!d)return!1;var o=(0,i.getStorageSafely)(a)||[];return!o.find((function(e){return e.actId===d.id}))&&(!r[d.id]||!o.find((function(e){return e.actId===r[d.id]}))||((0,i.setStorageSafely)(a,[].concat(o,[{actId:d.id,lastPopTime:Date.now(),totalPopTimes:1,type:"copy"}])),s.reportError("详情页弹过窗的用户",{level:"info",msg:e+t}),!1))}},ready:function(){var e=this;(0,a.getPopupSet)({setKey:"product_detail_popup_set"}).then((function(t){var a=(t||[])[0];a&&(e.setData({adList:{A:[d({},a,a.materialJson||{},{id:a.popKey})],B:[d({},a,a.materialJson||{},{id:a.popKey})]}}),e._canShow("A",1)?e._changeSelectedAd("A",1):e._canShow("B",1)&&e._changeSelectedAd("B",1))}))}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/smart-overlay/smart-overlay.js'});require("zhenguo/pages/product/com/smart-overlay/smart-overlay.js");