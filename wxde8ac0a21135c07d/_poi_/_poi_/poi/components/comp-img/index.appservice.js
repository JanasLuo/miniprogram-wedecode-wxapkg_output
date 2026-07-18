$gwx106_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx106_XC_1 || [];
function gz$gwx106_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx106_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx106_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx106_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_imgOnLoadError'])
Z([3,'_imgOnLoad'])
Z([3,'external-class'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[2,'-'],[[2,'-'],[[2,'-'],[[7],[3,'show']],[[7],[3,'menu']]],[[7],[3,'by']]],[[7],[3,'longpress']]])
Z([[7],[3,'img']])
Z([a,[3,'width: '],[[2,'?:'],[[7],[3,'width']],[[2,'+'],[[7],[3,'width']],[1,'rpx']],[1,'100%']],[3,';height: '],[[2,'?:'],[[7],[3,'height']],[[2,'+'],[[7],[3,'height']],[1,'rpx']],[1,'100%']],[3,';display:block;']])
Z([[7],[3,'webp']])
})(__WXML_GLOBAL__.ops_cached.$gwx106_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx106_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx106_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx106_XC_1=true;
var x=['./poi/components/comp-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx106_XC_1_1()
var xC=_mz(z,'image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'showMenuByLongpress',4,'src',5,'style',6,'webp',7],[],e,s,gg)
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx106_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx106_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['poi/components/comp-img/index.wxml'] = [$gwx106_XC_1, './poi/components/comp-img/index.wxml'];else __wxAppCode__['poi/components/comp-img/index.wxml'] = $gwx106_XC_1( './poi/components/comp-img/index.wxml' );
	;__wxRoute = "poi/components/comp-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="poi/components/comp-img/index.js";define("poi/components/comp-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=t(require("./lib/util"));require("../../../npm/regenerator-runtime/runtime.js");function r(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){if("undefined"==typeof Symbol||!(Symbol.iterator in Object(t)))return;var n=[],r=!0,a=!1,o=void 0;try{for(var i,c=t[Symbol.iterator]();!(r=(i=c.next()).done)&&(n.push(i.value),!e||n.length!==e);r=!0);}catch(t){a=!0,o=t}finally{try{r||null==c.return||c.return()}finally{if(a)throw o}}return n}(t,e)||function(t,e){if(!t)return;if("string"==typeof t)return a(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);"Object"===n&&t.constructor&&(n=t.constructor.name);if("Map"===n||"Set"===n)return Array.from(t);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return a(t,e)}(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function a(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function o(t,e,n){if(!t)return"";if(/^\/\//.test(t)&&(t="https:".concat(t)),!/(http|https):\/\/(p0|p1|img).meituan.net\//.test(t))return t;if(/.gif/.test(t))return function(t,e,n){if(!e||!n)return console.warn("只有添加宽高后gif图片才会被裁切"),t;t=/\d+\.\d+/.test(t)?t.replace(/\d+\.\d+/,"".concat(e,".").concat(n)):t.replace(/(meituan.net\/)(\s*)/,(function(t,r,a){return r+"".concat(e,".").concat(n,"/")+a}));return t}(t,e,n);t=t.replace(/^http:/,"https:");var a,o=encodeURIComponent("@"),i="";if(/\@/.test(t)){var c=r(t.split("@"),2);t=c[0],i=c[1]}if(a=i.split("|").find((function(t){return/watermark/.test(t)})),!e||!n){var s=["1e_80q"].concat(!!e&&"".concat(e,"w")).concat(!!n&&"".concat(n,"h")).filter((function(t){return t}));return a?"".concat(t).concat(o).concat(s.join("_"),"|").concat(a):"".concat(t).concat(o).concat(s.join("_"))}return a?"".concat(t).concat(o).concat(e,"w_").concat(n,"h_1e_1c_80q|").concat(a):"".concat(t).concat(o).concat(e,"w_").concat(n,"h_1e_1c_80q")}Component({options:{styleIsolation:"apply-shared"},properties:{src:{type:String,value:""},mode:String,webp:Boolean,lazyLoad:Boolean,showMenuByLongpress:Boolean,isConCurrent:{type:Boolean,value:!1},width:{type:Number,value:0},height:{type:Number,value:0}},data:{img:""},observers:{src:function(t){return e().async((function(e){for(var n=this;;)switch(e.prev=e.next){case 0:if(this.src=t,t){e.next=3;break}return e.abrupt("return");case 3:t=o(t,this.data.width,this.data.height),this.callbacks[t]||!this.data.isConCurrent?this.setData({img:t}):this.index=this.imgInfo.addResources(t,(function(){n.setData({img:t})}));case 6:case"end":return e.stop()}}),null,this,null,Promise)}},created:function(){this.imgInfo=n.default.getInstance(),this.callbacks={}},detached:function(){},methods:{_imgOnLoad:function(t){this.callbacks[this.data.img]=1,this.imgInfo.loadResources(this.index),this.triggerEvent("load",{e:t})},_imgOnLoadError:function(t){console.log("errr",t),this.triggerEvent("error",{e:t})}},externalClasses:["external-class"]});
},{isPage:false,isComponent:true,currentFile:'poi/components/comp-img/index.js'});require("poi/components/comp-img/index.js");