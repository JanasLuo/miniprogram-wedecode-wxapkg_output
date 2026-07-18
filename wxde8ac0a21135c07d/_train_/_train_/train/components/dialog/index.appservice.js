$gwx97_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_3 || [];
function gz$gwx97_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'center'])
Z([3,'zan-dialog--container'])
Z([[7],[3,'title']])
Z([[7],[3,'buttons']])
Z([3,'index'])
Z([3,'handleButtonClick'])
Z([3,'zan-dialog__button'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'zan-dialog__button-inside--first'],[1,'zan-dialog__button-inside']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([[6],[[7],[3,'item']],[3,'openType']])
Z([[6],[[7],[3,'item']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_3=true;
var x=['./train/components/dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_3_1()
var lK=_mz(z,'pop-manager',['show',0,'type',1],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',2,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'zan-button',['bind:btnclick',6,'class',1,'customClass',2,'data-type',3,'openType',4],[],xQ,oP,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,11,xQ,oP,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
_(oR,cT)
return oR
}
eN.wxXCkey=4
_2z(z,4,bO,e,s,gg,eN,'item','index','index')
tM.wxXCkey=1
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/components/dialog/index.wxml'] = [$gwx97_XC_3, './train/components/dialog/index.wxml'];else __wxAppCode__['train/components/dialog/index.wxml'] = $gwx97_XC_3( './train/components/dialog/index.wxml' );
	;__wxRoute = "train/components/dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/components/dialog/index.js";define("train/components/dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=function(){};Component({properties:{},data:{title:"",buttons:[],message:" ",selector:"#zan-dialog",buttonsShowVertical:!1,showConfirmButton:!0,confirmButtonText:"确定",confirmButtonColor:"#3CC51F",showCancelButton:!1,cancelButtonText:"取消",cancelButtonColor:"#333",key:"",show:!1,showCustomBtns:!1,promiseFunc:{},messageAlign:"left"},methods:{handleButtonClick:function(o){var e=(o.currentTarget||{}).dataset||{},n=this.data.promiseFunc||{},s=n.resolve||t,a=n.reject;this.setData({show:!1}),this.data.showCustomBtns?s({type:e.type}):"confirm"===e.type?s({type:"confirm"}):(a||t)({type:"cancel"})}}});
},{isPage:false,isComponent:true,currentFile:'train/components/dialog/index.js'});require("train/components/dialog/index.js");