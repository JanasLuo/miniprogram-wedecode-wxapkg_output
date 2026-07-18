$gwx49_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_6 || [];
function gz$gwx49_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_imgOnLoadError'])
Z([3,'_imgOnLoad'])
Z([[2,'-'],[[7],[3,'lazy']],[[7],[3,'load']]])
Z([[7],[3,'mode']])
Z([[2,'-'],[[2,'-'],[[2,'-'],[[7],[3,'show']],[[7],[3,'menu']]],[[7],[3,'by']]],[[7],[3,'longpress']]])
Z([[7],[3,'img']])
Z([3,'width:100%;height:100%;display:inline-block;'])
Z([[7],[3,'webp']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_6=true;
var x=['./gcpoi/components/component-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_6_1()
var hEC=_mz(z,'image',['binderror',0,'bindload',1,'lazyLoad',1,'mode',2,'showMenuByLongpress',3,'src',4,'style',5,'webp',6],[],e,s,gg)
_(r,hEC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/component-img/index.wxml'] = [$gwx49_XC_6, './gcpoi/components/component-img/index.wxml'];else __wxAppCode__['gcpoi/components/component-img/index.wxml'] = $gwx49_XC_6( './gcpoi/components/component-img/index.wxml' );
	;__wxRoute = "gcpoi/components/component-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/component-img/index.js";define("gcpoi/components/component-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("./lib/util.js"));function c(t,e,r){if(!t)return"";if(t=decodeURIComponent(t),!/(http|https):\/\/(p0|p1|img).meituan.net\//.test(t))return t;if(/.gif/.test(t))return function(t,e,n){if(!e||!n)return console.warn("只有添加宽高后gif图片才会被裁切"),t;t=/\d+\.\d+/.test(t)?t.replace(/\d+\.\d+/,"".concat(e,".").concat(n)):t.replace(/(meituan.net\/)(\s*)/,(function(t,r,a){return r+"".concat(e,".").concat(n,"/")+a}));return t}(t,e,r);t=t.replace(/^http:/,"https:");var a,i=encodeURIComponent("@"),c="";if(/\@/.test(t)){var o=t.split("@"),s=n(o,2);t=s[0],c=s[1]}if(a=c.split("|").find((function(t){return/watermark/.test(t)})),!e||!r){var u=["1e_80q"].concat(!!e&&"".concat(e,"w")).concat(!!r&&"".concat(r,"h")).filter((function(t){return t}));return a?"".concat(t).concat(i).concat(u.join("_"),"|").concat(a):"".concat(t).concat(i).concat(u.join("_"))}return a?"".concat(t).concat(i).concat(e,"w_").concat(r,"h_1e_1c_80q|").concat(a):"".concat(t).concat(i).concat(e,"w_").concat(r,"h_1e_1c_80q")}Component({options:{styleIsolation:"apply-shared"},properties:{src:{type:String,default:""},mode:String,webp:Boolean,"lazy-load":Boolean,"show-menu-by-longpress":Boolean,isConCurrent:{type:Boolean,default:!1},width:String,height:String},data:{img:""},observers:{src:(t=a(r().mark((function t(e){var n=this;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.src=e,e){t.next=3;break}return t.abrupt("return");case 3:e=c(e,this.data.width,this.data.height),this.callbacks[e]||!this.data.isConCurrent?this.setData({img:e}):this.index=this.imgInfo.addResources(e,(function(){n.setData({img:e})}));case 6:case"end":return t.stop()}}),t,this)}))),function(e){return t.apply(this,arguments)})},created:function(){this.imgInfo=i.default.getInstance(),this.callbacks={}},detached:function(){},methods:{_imgOnLoad:function(t){this.callbacks[this.data.img]=1,this.imgInfo.loadResources(this.index),this.triggerEvent("load",{e:t})},_imgOnLoadError:function(t){console.log("errr",t),this.triggerEvent("error",{e:t})}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/component-img/index.js'});require("gcpoi/components/component-img/index.js");