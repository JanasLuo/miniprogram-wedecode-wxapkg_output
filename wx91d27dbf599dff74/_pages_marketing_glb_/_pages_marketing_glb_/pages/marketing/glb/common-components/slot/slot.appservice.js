$gwx69_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_1 || [];
function gz$gwx69_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[8],'showList',[[7],[3,'showDataList']]],[[8],'onPageEvent',[[7],[3,'onPageEvent']]]],[[8],'query',[[7],[3,'query']]]],[[8],'pageId',[[7],[3,'pageId']]]])
Z([3,'allComp'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_1=true;
var x=['./pages/marketing/glb/common-components/slot/slot.wxml','../compTemplate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_1_1()
var oVD=e_[x[0]].i
_ai(oVD,x[1],e_,x[0],1,1)
var fWD=_v()
_(r,fWD)
var cXD=_oz(z,1,e,s,gg)
var hYD=_gd(x[0],cXD,e_,d_)
if(hYD){
var oZD=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
fWD.wxXCkey=3
hYD(oZD,oZD,fWD,gg)
gg.f=cur_globalf
}
else _w(cXD,x[0],2,14)
oVD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb/common-components/slot/slot.wxml'] = [$gwx69_XC_1, './pages/marketing/glb/common-components/slot/slot.wxml'];else __wxAppCode__['pages/marketing/glb/common-components/slot/slot.wxml'] = $gwx69_XC_1( './pages/marketing/glb/common-components/slot/slot.wxml' );
	;__wxRoute = "pages/marketing/glb/common-components/slot/slot";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb/common-components/slot/slot.js";define("pages/marketing/glb/common-components/slot/slot.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=require("../../../../../bases/component.js"),n=function(t){return t&&t.__esModule?t:{default:t}}(require("./behavior.js")),o=getApp();new e.JDComponent({behaviors:[n.default],properties:{showList:{type:Array,value:[],observer:function(e){this.setData({showDataList:e.map(function(e){return t({isTabCont:!0},e)})})}},query:Object,pageId:String,name:String},data:{showDataList:[]},attached:function(){var t=this;"shopGuideTab"==this.data.name&&o.event.on("market:slot:getShowComponentConfig:"+this.data.name+this.data.pageId,function(e,n,o){e&&e(t.getShowComponentConfig(n,o))})},methods:{getShowComponentConfig:function(t,e){var n=this.data.showDataList.filter(function(e){return e.componentKey===t})[0]||null;return n||e||o.event.emit("market:index:getShowComponentConfig"+this.data.pageId,function(t){n=t},t,!0),n}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb/common-components/slot/slot.js'});require("pages/marketing/glb/common-components/slot/slot.js");