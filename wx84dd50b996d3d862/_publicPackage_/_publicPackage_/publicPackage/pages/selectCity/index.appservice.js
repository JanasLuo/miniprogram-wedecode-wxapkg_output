$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./publicPackage/pages/selectCity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectCity/index.wxml'] = [$gwx1_XC_14, './publicPackage/pages/selectCity/index.wxml'];else __wxAppCode__['publicPackage/pages/selectCity/index.wxml'] = $gwx1_XC_14( './publicPackage/pages/selectCity/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectCity/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectCity/index.js";define("publicPackage/pages/selectCity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../cityData.js"),n=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};var a=getApp().AH_STAT;Page({data:{},onLoad:function(t){a.Event.stat("evt","pv","auto_mini_tools_select_city_pv",t),this.data.provinceid=t.provinceid,this.data.provincename=t.provincename,function(t){var e=t.options.sendname,n=t.data.provinceid,a=[];if(i.cityData.map((function(t){t.list.map((function(t){t.id==parseInt(n)&&(a=t.list)}))})),e&&"finance"===e){var r=getCurrentPages(),c=r[r.length-3].data.buyCarCity,s=c.citys,d=c.pickCityList,o=[];if(s.length>0){var u=s.map((function(t){var e=Object.keys(t)[0];return{provinceId:parseInt(e),data:t[e]}})).filter((function(t){return t.provinceId===parseInt(n)}));o=u[0].data.map((function(t){return t.cityId}))}else if(d&&d.length>0){var p=d.filter((function(t){return t.provinceId===parseInt(n)}));o=p.map((function(t){return t.cityId}))}o&&o.length>0&&(a=a.filter((function(t){return o.indexOf(t.id)>=0})))}t.setData({cityList:a})}(this)},tapCity:(0,n.default)((function(t){var i=this.data,n=i.provinceid,a=i.provincename,r=this.options.renderKey,c=t.currentTarget.dataset.item,s={isCache:!0,provinceid:n,provincename:a,cityid:c.id,cityname:c.name,id:c.id,name:c.name},d=getCurrentPages(),o=d[d.length-3];r?o.setData(e({},r,s)):(wx.setStorageSync("selcity",s),o.setData({selectedCity:s})),wx.navigateBack({delta:2})}),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectCity/index.js'});require("publicPackage/pages/selectCity/index.js");