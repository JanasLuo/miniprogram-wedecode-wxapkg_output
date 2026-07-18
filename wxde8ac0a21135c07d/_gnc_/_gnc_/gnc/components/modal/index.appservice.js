$gwx11_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_16 || [];
function gz$gwx11_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-conatiner'])
Z([[7],[3,'statusIcon']])
Z([3,'modal-status'])
Z([[2,'=='],[[7],[3,'status']],[1,'loading']])
Z([[2,'&&'],[[7],[3,'status']],[[2,'!=='],[[7],[3,'status']],[1,'loading']]])
Z([3,'status-icon'])
Z([[6],[[7],[3,'statusUrlList']],[[7],[3,'status']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'status']],[[7],[3,'buttonText']]],[[2,'!=='],[[7],[3,'status']],[1,'loading']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_16=true;
var x=['./gnc/components/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_16_1()
var oLD=_n('view')
_rz(z,oLD,'class',0,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,1,e,s,gg)){cMD.wxVkey=1
var lOD=_n('view')
_rz(z,lOD,'class',2,e,s,gg)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,3,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,4,e,s,gg)){tQD.wxVkey=1
var eRD=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(tQD,eRD)
}
aPD.wxXCkey=1
tQD.wxXCkey=1
tQD.wxXCkey=3
_(cMD,lOD)
}
var oND=_v()
_(oLD,oND)
if(_oz(z,7,e,s,gg)){oND.wxVkey=1
}
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
_(r,oLD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/modal/index.wxml'] = [$gwx11_XC_16, './gnc/components/modal/index.wxml'];else __wxAppCode__['gnc/components/modal/index.wxml'] = $gwx11_XC_16( './gnc/components/modal/index.wxml' );
	;__wxRoute = "gnc/components/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/modal/index.js";define("gnc/components/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{visible:{type:Boolean,value:!1},title:{type:String,value:""},subtitle:{type:String,value:""},statusIcon:{type:String,value:!0},status:{type:String,value:""},buttonText:{type:String,value:"我知道了"}},data:{statusUrlList:{success:"https://img.meituan.net/dpmobile/771bb0e667007bd25b8595fe4b9288ad3829.png",failed:"https://img.meituan.net/dpmobile/7b177734bf9a455399bb841eec00d51a2980.png",delay:"https://img.meituan.net/dpmobile/df9cad97b013b0069c2e535ab430f1722630.png"}},methods:{handleClickOk:function(){this.triggerEvent("ok"),this.setData({visible:!1})}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/modal/index.js'});require("gnc/components/modal/index.js");