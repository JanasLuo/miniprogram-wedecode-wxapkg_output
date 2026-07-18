$gwx78_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_35 || [];
function gz$gwx78_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stopMove'])
Z([3,'cancel'])
Z([3,'mask'])
Z([3,'crowd-modal-container'])
Z(z[1])
Z([3,'icon right'])
Z([3,'https://p0.meituan.net/ingee/4eea7e37b40e02404b66c5faf90a70792581.png'])
Z([3,'content'])
Z([[7],[3,'crowdTitle']])
Z([[7],[3,'crowdContent']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_35=true;
var x=['./ticket/components/native-com/pop-crowd/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_35_1()
var eLJ=_n('view')
_rz(z,eLJ,'catchtouchmove',0,e,s,gg)
var bMJ=_mz(z,'popup-mask',['bind:closeLayer',1,'popZindex',1],[],e,s,gg)
_(eLJ,bMJ)
var oNJ=_n('view')
_rz(z,oNJ,'class',3,e,s,gg)
var xOJ=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oPJ=_n('image')
_rz(z,oPJ,'src',6,e,s,gg)
_(xOJ,oPJ)
_(oNJ,xOJ)
var fQJ=_mz(z,'scroll-view',['scrollY',-1,'class',7],[],e,s,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,8,e,s,gg)){cRJ.wxVkey=1
}
var hSJ=_v()
_(fQJ,hSJ)
if(_oz(z,9,e,s,gg)){hSJ.wxVkey=1
}
cRJ.wxXCkey=1
hSJ.wxXCkey=1
_(oNJ,fQJ)
_(eLJ,oNJ)
_(r,eLJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/pop-crowd/index.wxml'] = [$gwx78_XC_35, './ticket/components/native-com/pop-crowd/index.wxml'];else __wxAppCode__['ticket/components/native-com/pop-crowd/index.wxml'] = $gwx78_XC_35( './ticket/components/native-com/pop-crowd/index.wxml' );
	;__wxRoute = "ticket/components/native-com/pop-crowd/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/pop-crowd/index.js";define("ticket/components/native-com/pop-crowd/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{crowdTitle:{type:String,value:""},crowdContent:{type:String,value:""},dealInfo:{type:Object,value:{}}},data:{crowdTitle:"",crowdContent:"",dealInfo:null},methods:{cancel:function(){this.triggerEvent("closeMask")}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/pop-crowd/index.js'});require("ticket/components/native-com/pop-crowd/index.js");