$gwx12_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_9 || [];
function gz$gwx12_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'popupShow']])
Z(z[0])
Z([[7],[3,'animationData']])
Z([3,'clickContent'])
Z([3,'popup animation--positon'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([[2,'||'],[[7],[3,'title']],[[2,'!'],[[7],[3,'hiddenCloseIcon']]]])
Z([3,'noop'])
Z([3,'popup__top'])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_9=true;
var x=['./factory-package/components/popup-bottom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_9_1()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
}
var fCC=_v()
_(r,fCC)
if(_oz(z,1,e,s,gg)){fCC.wxVkey=1
var cDC=_mz(z,'view',['animation',2,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,6,e,s,gg)){hEC.wxVkey=1
var oFC=_mz(z,'view',['catchtouchmove',7,'class',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,9,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
_(hEC,oFC)
}
var oHC=_n('slot')
_(cDC,oHC)
hEC.wxXCkey=1
_(fCC,cDC)
}
oBC.wxXCkey=1
fCC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/popup-bottom/index.wxml'] = [$gwx12_XC_9, './factory-package/components/popup-bottom/index.wxml'];else __wxAppCode__['factory-package/components/popup-bottom/index.wxml'] = $gwx12_XC_9( './factory-package/components/popup-bottom/index.wxml' );
	;__wxRoute = "factory-package/components/popup-bottom/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/components/popup-bottom/index.js";define("factory-package/components/popup-bottom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../utils/commonAnimation"))&&t.__esModule?t:{default:t};Component({properties:{height:{type:String,value:"70%"},title:{type:String,value:""},hiddenCloseIcon:{type:Boolean,value:!1},popupShow:{type:Boolean,value:!1,observer:function(t){this.setLayer(t)}}},data:{contentShow:!1},methods:{noop:function(){},openPopup:function(){this.setLayer(!0)},closePopup:function(){this.setLayer(!1)},setLayer:function(t){var o,n=this;o=e.default.relatedShow(t),t?this.setData({popupShow:t},(function(){n.setData({animationData:o})})):this.setData({animationData:o},(function(){n.triggerEvent("hide"),setTimeout((function(){n.setData({popupShow:t})}),220)}))},popupExecutiveProcess:function(t){var e=this;t?this.setData({popupShow:t,contentShow:t}):this.setData({contentShow:t},(function(){setTimeout((function(){e.setData({popupShow:t})}),300)}))},clickContent:function(){}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/components/popup-bottom/index.js'});require("factory-package/components/popup-bottom/index.js");