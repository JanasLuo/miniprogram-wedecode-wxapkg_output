$gwx61_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_14 || [];
function gz$gwx61_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'buy-inner'])
Z([[7],[3,'showIconList']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'next',[[8],'en',[1,'onBtnClick']]])
Z([[7],[3,'kdtId']])
Z([3,'add_shopping_car'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_14=true;
var x=['./packages/async-core/@y/dt/src/dc/buy-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_14_1()
var aPD=_n('view')
_rz(z,aPD,'class',0,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,1,e,s,gg)){tQD.wxVkey=1
}
var eRD=_mz(z,'a',['bind:_init',2,'bind:next',1,'data-t',2,'kdtId',3,'scene',4],[],e,s,gg)
_(aPD,eRD)
tQD.wxXCkey=1
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/buy-button/index.wxml'] = [$gwx61_XC_14, './packages/async-core/@y/dt/src/dc/buy-button/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/buy-button/index.wxml'] = $gwx61_XC_14( './packages/async-core/@y/dt/src/dc/buy-button/index.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/buy-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/buy-button/index.js";define("packages/async-core/@y/dt/src/dc/buy-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hBzc",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{hBzc:function(t,e,o){o.r(e);var r=o("g9W+"),i=o("EqB2"),n=o("kmEe"),a=o("2Dtx"),c={mixins:[Object(i.a)({optDesc:n.a})],props:{kdtId:Number},computed:{showIconList(){var{align:t}=this.opt;return t===r.a.right&&this.iconList.length},iconList(){var{iconEntry:t}=this.opt;return t.filter(t=>t.enable===r.d.open)},bgStyle(){var{btnPdBottom:t,bgHeight:e,bgEnable:o,bgRadius:i,btnPdLeftRight:n,bgColor:c}=this.opt,s={"padding-bottom":"calc("+t+"px + var(--buy-button-iphone-safe-area, 0px))","padding-left":n+"px","padding-right":n+"px"};return o===r.b.open&&(s.height="calc("+e+"px + var(--buy-button-iphone-safe-area, 0px))",s["border-radius"]=i+"px "+i+"px 0 0",s["background-color"]=c),Object(a.a)(s)},btnStyle(){var{btnTextSize:t,btnRadius:e,btnHeight:o,btnCustomBgColor:i,btnColorType:n,btnCustomTextColor:c,btnMgLeft:s,align:b}=this.opt,u={height:o+"px","font-size":t+"px","border-radius":e+"px","line-height":o+"px"};return n===r.c.custom?(u.color=c,u["background-color"]=i):(u.color="var(--main-text)",u["background-color"]="var(--main-bg)"),this.iconList.length&&b===r.a.right&&(u["margin-left"]=s+"px"),Object(a.a)(u)}},methods:{onIconClick(t){this.$emit("jumpToLink",t)},onBtnClick(){this.$emit("buy-click")}},ud:!0},s=o("9ZMt");e.default=s.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/buy-button/index.js'});require("packages/async-core/@y/dt/src/dc/buy-button/index.js");