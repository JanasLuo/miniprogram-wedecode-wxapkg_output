$gwx11_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_15 || [];
function gz$gwx11_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'shopInfo']],[3,'buttonDesc']],[[6],[[7],[3,'shopInfo']],[3,'buttonUrl']]])
Z([3,'handleShopTap'])
Z([3,'lyy-shop-url'])
Z([3,'skip-tips-icon'])
Z([3,'https://p0.meituan.net/travelcube/1980dd6e3d9c3e91d6bcb9a08a800b7d773.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_15=true;
var x=['./gnc/components/lyy-shop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
var fID=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cJD=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(fID,cJD)
_(oHD,fID)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/lyy-shop/index.wxml'] = [$gwx11_XC_15, './gnc/components/lyy-shop/index.wxml'];else __wxAppCode__['gnc/components/lyy-shop/index.wxml'] = $gwx11_XC_15( './gnc/components/lyy-shop/index.wxml' );
	;__wxRoute = "gnc/components/lyy-shop/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/lyy-shop/index.js";define("gnc/components/lyy-shop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component({properties:{token:{type:String},source:{type:String},env:{type:String,value:"prod"},swimlane:{type:String,value:""}},externalClasses:["root-class"],data:{shopInfo:{}},ready:function(){this.initData()},methods:{checkValid:function(t){return t&&200===t.code},initData:function(){var t=this;this.fetchShopInfo().then((function(e){if(t.checkValid(e)){var n=e.data||{};t.setData({shopInfo:n})}}))},getShopInfoParams:function(){return{token:this.properties.token,source:this.properties.source}},getShopUrl:function(){return("prod"===this.properties.env?"https://i.meituan.com":"https://test.i.meituan.com")+"/carnation/campaign/lyy/shop/toast/info"},fetchShopInfo:function(){var e={url:this.getShopUrl(),data:this.getShopInfoParams(),method:"get"};return this.properties.swimlane&&(e.header={swimlane:this.properties.swimlane}),new Promise((function(n,i){t.request(Object.assign({},e,{success:function(t){var e=t.statusCode,o=t.data;return 200===e?n(o):i(o)},fail:function(t){return i(t)}}))}))},handleShopTap:function(){t.navigateTo({url:this.data.shopInfo.buttonUrl})}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/lyy-shop/index.js'});require("gnc/components/lyy-shop/index.js");