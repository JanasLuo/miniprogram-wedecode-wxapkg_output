$gwx1_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_12 || [];
function gz$gwx1_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_12=true;
var x=['./publicPackage/pages/select-region/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-region/index.wxml'] = [$gwx1_XC_12, './publicPackage/pages/select-region/index.wxml'];else __wxAppCode__['publicPackage/pages/select-region/index.wxml'] = $gwx1_XC_12( './publicPackage/pages/select-region/index.wxml' );
	;__wxRoute = "publicPackage/pages/select-region/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/select-region/index.js";define("publicPackage/pages/select-region/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e=require("../../../requests/request.js"))&&e.__esModule?e:{default:e};var r=getApp().AH_STAT;Page({data:{city:{current:"北京",show:!1,list:[],data:[]}},onLoad:function(e){var t=e.provinceid,a=e.provincename,i=e.cityid,n=e.cityname;this.setData({provinceid:t,provincename:a,cityid:i,cityname:n}),r.Event.stat("evt","pv","auto_mini_tools_select_region_pv",e),this.getArea()},getArea:function(){var e=this;return a(t().mark((function a(){var r,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.default.getArea({data:{cid:e.data.cityid}});case 3:r=t.sent,n=r.result||[],e.setData({"city.list":n}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0);case 11:case"end":return t.stop()}}),a,null,[[0,8]])})))()},selectCity:function(e){var t=this.data,a=t.provinceid,i=t.provincename,r=t.cityid,n=t.cityname,c=e.currentTarget.dataset,s={isCache:!0,id:r,name:n,cityid:r,cityname:n,provinceid:a,provincename:i,countyid:c.id,countyname:c.name};this.setSelectCityTimes();var o=getCurrentPages();o.forEach((function(e,t){t<o.length-1&&(e.data.selcity=s)})),wx.setStorageSync("selcity",s),wx.navigateBack({delta:3})},setSelectCityTimes:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],t=Date.parse(new Date)/(e?1e3:1);wx.setStorageSync("selectCityTimestamp",t)}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/select-region/index.js'});require("publicPackage/pages/select-region/index.js");