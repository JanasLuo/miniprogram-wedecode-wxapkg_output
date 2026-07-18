$gwx_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_24 || [];
function gz$gwx_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTitle']])
Z([[7],[3,'isTextTitle']])
Z([[7],[3,'isImgTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_24=true;
var x=['./@y/dt/src/captain/module-title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_24_1()
var oLG=_v()
_(r,oLG)
if(_oz(z,0,e,s,gg)){oLG.wxVkey=1
var fMG=_n('view')
var cNG=_v()
_(fMG,cNG)
if(_oz(z,1,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(fMG,hOG)
if(_oz(z,2,e,s,gg)){hOG.wxVkey=1
}
cNG.wxXCkey=1
hOG.wxXCkey=1
_(oLG,fMG)
}
oLG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y/dt/src/captain/module-title/index.wxml'] = [$gwx_XC_24, './@y/dt/src/captain/module-title/index.wxml'];else __wxAppCode__['@y/dt/src/captain/module-title/index.wxml'] = $gwx_XC_24( './@y/dt/src/captain/module-title/index.wxml' );
	;__wxRoute = "@y/dt/src/captain/module-title/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y/dt/src/captain/module-title/index.js";define("@y/dt/src/captain/module-title/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Cu5w",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Cu5w:function(t,e,i){i.r(e);var l=i("9ZMt"),u=i("EqB2"),a=i("mgUg"),s=i("/XVY"),o=Object(s.a)({titleType:{default:"0"},titleValue:{default:""},titleDefaultBg:{default:"https://img01.yzcdn.cn/upload_files/2021/05/24/FidBlBv7KNS-8gfuOuhGUJzn81oP.png"},titleFontSize:{default:"20px"},customTxtStyle:{default:""},customImgStyle:{default:""}}),g=i("MLLI"),r=i("2Dtx"),n={mixins:[Object(u.a)({optDesc:o})],logicData:()=>({imageHeight:0}),computed:{showTitle(){return this.opt.titleType!==a.a.DISABLE},isTextTitle(){return this.opt.titleType===a.a.DEFAULT},isImgTitle(){return this.opt.titleType===a.a.CUSTOM},imageStyle(){return"weapp"!==l.default.getEnv()?"":"height: "+this.imageHeight+"px;"+this.opt.customImgStyle},textSyle(){return""+Object(r.a)({"background-image":"url("+this.opt.titleDefaultBg+")","font-size":this.opt.titleFontSize})+this.opt.customTxtStyle}},mounted(){"weapp"===l.default.getEnv()&&this.isImgTitle&&l.default.$native.getImageInfo({src:this.opt.titleValue,success:t=>{this.imageHeight=t.height*((Object(g.b)().windowWidth||375)/t.width)}})},ud:!0};e.default=l.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'@y/dt/src/captain/module-title/index.js'});require("@y/dt/src/captain/module-title/index.js");