$gwx64_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_1 || [];
function gz$gwx64_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_1=true;
var x=['./pages/mini_video/components/collectBtn/collectBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/collectBtn/collectBtn.wxml'] = [$gwx64_XC_1, './pages/mini_video/components/collectBtn/collectBtn.wxml'];else __wxAppCode__['pages/mini_video/components/collectBtn/collectBtn.wxml'] = $gwx64_XC_1( './pages/mini_video/components/collectBtn/collectBtn.wxml' );
	;__wxRoute = "pages/mini_video/components/collectBtn/collectBtn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/collectBtn/collectBtn.js";define("pages/mini_video/components/collectBtn/collectBtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../common/js/base/index.js"),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}(require("../../../../common/toast/toast.js")),n=require("../../../../common/utils.js"),c=require("../../../../common/login/login.js"),a=require("../../common/js/util/util.js"),i=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/js/behaviors/report.js"));new t.JDComponent({properties:{fData:{type:Object,value:{}},item:{type:Object,value:{}},rec_broker:{type:String,value:""},channel:{type:String,value:""},itemIndex:{type:Number,value:""},source_rd:{type:String,value:""}},behaviors:[i.default],data:{collectIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/174794/39/26140/3966/61dd9307E4da6e4ce/f634745e746f05de.png",cancelCollectionIcon:"https://img12.360buyimg.com/img/s88x88_jfs/t1/89655/22/20767/3514/61dd9306Ea1c75b16/002dafda9b8d12be.png"},observers:{fData:function(t){this.setData({favorState:t&&t.favorState})}},ready:function(){console.log("收藏数据",this.properties.source_rd,this.data.fData)},methods:{collectBtn:(0,n.throttle)(function(t){var e=this.data,o=e.item;e.favorState?this.cancelCollection():this.collection(),this.report({item:o,ptag:"138567.109.8"},0)},300),collection:function(){var t=this,n=this.data.item,i={skuId:(0,a.getProp)(n,"domain.data.skuInfo.skuId")};(0,e.collectionData)(i).then(function(e){switch(e.code){case"0":t.setData({favorState:!0}),o.show({icon:o.ICON.SUCCESS,content:"收藏成功"});break;case"2":o.show({icon:o.ICON.SUCCESS,content:"您已达收藏上限"});break;case"302":(0,c.doLogin)().then(function(){t.collection()}).catch(function(t){console.log("收藏登录异常",t)});break;default:o.show({icon:o.ICON.ERROR,content:"收藏失败"})}}).catch(function(t){o.show({icon:o.ICON.ERROR,content:"收藏失败"})})},cancelCollection:function(){var t=this,n=this.data.item,i={skuId:(0,a.getProp)(n,"domain.data.skuInfo.skuId")};(0,e.cancelCollectionData)(i).then(function(e){switch(e.code){case"0":t.setData({favorState:!1}),o.show({icon:o.ICON.SUCCESS,content:"取消成功"});break;case"302":(0,c.doLogin)().then(function(){t.cancelCollection()}).catch(function(t){console.log("取消收藏登录异常",t)});break;default:o.show({icon:o.ICON.ERROR,content:"取消失败"})}}).catch(function(t){o.show({icon:o.ICON.ERROR,content:"取消失败"})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/collectBtn/collectBtn.js'});require("pages/mini_video/components/collectBtn/collectBtn.js");