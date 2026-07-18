$gwx_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_12 || [];
function gz$gwx_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_12=true;
var x=['./component/app-guide-contact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-guide-contact/index.wxml'] = [$gwx_XC_12, './component/app-guide-contact/index.wxml'];else __wxAppCode__['component/app-guide-contact/index.wxml'] = $gwx_XC_12( './component/app-guide-contact/index.wxml' );
	;__wxRoute = "component/app-guide-contact/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-guide-contact/index.js";define("component/app-guide-contact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../utils/util.js"))&&e.__esModule?e:{default:e};Component({properties:{show:{type:Boolean,value:!1,observer:"handleInitData"},zIndex:{type:Number,value:1001},title:{type:String,value:"按引导打开汽车之家App"},subTitle:{type:String,value:"查看更多精彩信息"},showImg:{type:String,value:"https://s.autoimg.cn/quickapp/wx-pro/shouxian/giude.png"},buttonText:{type:String,value:"立即打开/下载App"},sendTitle:{type:String,value:""},sendPath:{type:String,value:""},sendImg:{type:String,value:""}},data:{sendMessageTitle:"汽车之家",sendMessagePath:"/pages/home/index",sendMessageImg:"https://s.autoimg.cn/quickapp/wx-pro/shouxian/share.png"},methods:{closePopupClick:function(){this.setData({show:!1})},handleInitData:function(e){if(e){var s=this.data,a=s.sendTitle,n=s.sendPath,i=s.sendImg,g=s.sendMessageTitle,u=s.sendMessageImg;if(this.setData({sendMessageTitle:a||g,sendMessageImg:i||u}),n)this.setData({sendMessagePath:n});else{var p=getCurrentPages();if(p.length){var l=p[p.length-1],o=l.route,r=l.options;this.setData({sendMessagePath:"/".concat(o).concat(t.default.setQueryParam(r))})}}}}}});
},{isPage:false,isComponent:true,currentFile:'component/app-guide-contact/index.js'});require("component/app-guide-contact/index.js");