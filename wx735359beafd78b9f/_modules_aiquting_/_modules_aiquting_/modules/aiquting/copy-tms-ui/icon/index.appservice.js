$gwx1_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_22 || [];
function gz$gwx1_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_22=true;
var x=['./modules/aiquting/copy-tms-ui/icon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/icon/index.wxml'] = [$gwx1_XC_22, './modules/aiquting/copy-tms-ui/icon/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/icon/index.wxml'] = $gwx1_XC_22( './modules/aiquting/copy-tms-ui/icon/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/icon/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/icon/index.js";define("modules/aiquting/copy-tms-ui/icon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/slicedToArray"),i=require("../utils/style"),c={"arrow-right":"https://static.img.tai.qq.com/mp/tmsui/icon/arrow-right.svg","home-black":"https://static.img.tai.qq.com/mp/tmsui/icon/home-black.svg","back-black":"https://static.img.tai.qq.com/mp/tmsui/icon/return_black_1.svg",radio:"https://static.img.tai.qq.com/mp/tmsui/icon/radio.svg","radio-active":"https://static.img.tai.qq.com/mp/tmsui/icon/radio-active.svg",checkbox:"https://static.img.tai.qq.com/mp/tmsui/icon/checkbox-inactive.png","checkbox-active":"https://static.img.tai.qq.com/mp/tmsui/icon/checkbox-active.svg",star:"https://static.img.tai.qq.com/mp/tmsui/icon/star.svg","star-o":"https://static.img.tai.qq.com/mp/tmsui/icon/star-o.svg",correct:"https://static.img.tai.qq.com/mp/tmsui/icon/correct.svg","correct-o":"https://static.img.tai.qq.com/mp/tmsui/icon/correct-o.svg",delete:"https://static.img.tai.qq.com/mp/tmsui/icon/delete.svg",upload:"https://static.img.tai.qq.com/mp/tmsui/icon/upload.svg",file:"https://static.img.tai.qq.com/mp/tmsui/icon/file.svg"};Component({options:{addGlobalClass:!0},externalClasses:["custom-class","img-class"],properties:{name:String,src:String,size:{type:String,optionalTypes:[String],value:""},fillMode:{type:Boolean,value:!1},fillColor:{type:String,value:""}},observers:{"name, src, size, color, fillMode, fillColor":function(){this.init()}},data:{imgSrc:"",imgStyle:""},attached:function(){this.inited=!0,this.init()},methods:{init:function(){if(this.inited){var s=this.data,o=s.name,a=s.src,e=s.size,m=s.fillMode,r=s.fillColor,n="";if(e){var p=e.toString().split(","),l=(p=p.map((function(t){return t.trim()})))[0],g="rpx",h=p[1]||l,u="rpx";if(!/^\d+$/.test(l)){var q=(0,i.getNumberUnit)(l,0,"rpx"),v=t(q,2);l=v[0],g=v[1]}if(!/^\d+$/.test(h)){var d=(0,i.getNumberUnit)(h,0,"rpx"),f=t(d,2);h=f[0],u=f[1]}n="width: ".concat(l).concat(g,"; height: ").concat(h).concat(u,";"),m&&(n+="font-size:".concat(l).concat(g,";"))}m&&r&&(n+="filter: drop-shadow(".concat(r," -1em 0);"));var b=c[o]?c[o]:a;this.setData({imgSrc:b,imgStyle:n})}},onTapIcon:function(){this.triggerEvent("on-click")}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTapIcon",type:"bind:tap"}],tmsComponentName:"icon"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/icon/index.js'});require("modules/aiquting/copy-tms-ui/icon/index.js");