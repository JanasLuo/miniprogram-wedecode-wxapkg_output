$gwx69_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_9 || [];
function gz$gwx69_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_9=true;
var x=['./pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.wxml'] = [$gwx69_XC_9, './pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.wxml'];else __wxAppCode__['pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.wxml'] = $gwx69_XC_9( './pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.wxml' );
	;__wxRoute = "pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.js";define("pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../behavior.js")),a=require("../../../common/zw-report"),r=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../../common/stream-constants")),o=getApp();new t.JDComponent({behaviors:[e.default],properties:{list:Object,query:Object,pageId:String},data:{cartIconImg:"",cartBtnImg:"",marketText:""},attached:function(){var t=this.data.list,e={floorId:t.floorId,name:t.name,status:0,message:""};this._emitComponentEvent(e)},ready:function(){o.event.emit("market:component:loadBottomNav",{}),this.initPage()},methods:{initPage:function(){var t=this.data.list,e=t.cartIconImg,a=t.cartBtnImg,r=t.marketText;this.setData({cartIconImg:e||"https://img12.360buyimg.com/imagetools/jfs/t1/183149/32/39895/4811/65225661F6517a7b4/036432370c61c313.png",cartBtnImg:a||"https://img10.360buyimg.com/imagetools/jfs/t1/194439/21/38761/16717/65225665Fb2a19c61/329f7aee7cea493d.png",marketText:r})},clickCart:function(){this.reportCartClick(),this.$goto("/pages/cart/cart/cart",{})},reportCartClick:function(){(0,a.ZwReportClick)({pageId:r.PAGE_CODE+String(this.data.pageId).padStart(6,"0"),eid:"W_jdgwxcx_glbmarket_CartBar_Click",eparam:{floorid:this.data.list.floorId,channel:this.data.query.channel||"",id:this.data.pageId,position_name:"2"}})}},detached:function(){}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.js'});require("pages/marketing/glb/components/jdc-addcart/skin1/jdc-addcart.js");