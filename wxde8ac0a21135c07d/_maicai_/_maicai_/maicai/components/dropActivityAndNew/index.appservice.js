$gwx61_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_21 || [];
function gz$gwx61_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'close'])
Z([1,200])
Z([[2,'&&'],[[7],[3,'showDrop']],[[6],[[6],[[7],[3,'popData']],[3,'bgPic']],[3,'url']]])
Z([3,'center'])
Z([3,'pop-content'])
Z([[6],[[6],[[7],[3,'popData']],[3,'bgPic']],[3,'url']])
Z([3,'onPopClick'])
Z([3,'bitc-image'])
Z(z[5])
Z([[9],[[8],'width',[1,'640rpx']],[[8],'height',[1,'790rpx']]])
Z(z[0])
Z([3,'drop-close-button'])
Z([3,'https://p0.meituan.net/mallimages/9c1ca6753db5595d3422e323dfd805be2198.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_21=true;
var x=['./maicai/components/dropActivityAndNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_21_1()
var cGJ=_mz(z,'popup',['bindclose',0,'duration',1,'show',1,'type',2],[],e,s,gg)
var oHJ=_n('view')
_rz(z,oHJ,'class',4,e,s,gg)
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,5,e,s,gg)){lIJ.wxVkey=1
var aJJ=_mz(z,'bitc-image',['bind:tap',6,'class',1,'src',2,'webpConf',3],[],e,s,gg)
_(lIJ,aJJ)
}
var tKJ=_mz(z,'image',['bind:tap',10,'class',1,'src',2],[],e,s,gg)
_(oHJ,tKJ)
lIJ.wxXCkey=1
lIJ.wxXCkey=3
_(cGJ,oHJ)
_(r,cGJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/dropActivityAndNew/index.wxml'] = [$gwx61_XC_21, './maicai/components/dropActivityAndNew/index.wxml'];else __wxAppCode__['maicai/components/dropActivityAndNew/index.wxml'] = $gwx61_XC_21( './maicai/components/dropActivityAndNew/index.wxml' );
	;__wxRoute = "maicai/components/dropActivityAndNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/dropActivityAndNew/index.js";define("maicai/components/dropActivityAndNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../utils/component.js")({properties:{popData:{type:Object,value:{}},showDrop:{type:Boolean,value:!1}},methods:{close:function(){var t=this;this.setData({showDrop:!1},(function(){t.triggerEvent("close")}))},onPopClick:function(){this.triggerEvent("popClick")}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/dropActivityAndNew/index.js'});require("maicai/components/dropActivityAndNew/index.js");