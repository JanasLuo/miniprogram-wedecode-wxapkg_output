$gwx53_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_2 || [];
function gz$gwx53_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'dialog']],[3,'show']])
Z([3,'true'])
Z([3,'wx-tk-f hh c-c'])
Z([3,'wx-tk'])
Z([[2,'!'],[[6],[[7],[3,'dialog']],[3,'showCancel']]])
Z([[6],[[7],[3,'dialog']],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_2=true;
var x=['./food/components/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_2_1()
var xIB=_v()
_(r,xIB)
if(_oz(z,0,e,s,gg)){xIB.wxVkey=1
var oJB=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',3,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,4,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,5,e,s,gg)){hMB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
_(oJB,fKB)
_(xIB,oJB)
}
xIB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/components/dialog/dialog.wxml'] = [$gwx53_XC_2, './food/components/dialog/dialog.wxml'];else __wxAppCode__['food/components/dialog/dialog.wxml'] = $gwx53_XC_2( './food/components/dialog/dialog.wxml' );
	;__wxRoute = "food/components/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="food/components/dialog/dialog.js";define("food/components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{dialog:{show:!1,showCancel:!1,title:"",content:"",confirm:"",cancel:"",onOk:null,onCancel:null}},methods:{dialogConfirmHandle:function(){var n=this.data.dialog.onOk;n&&n(),this.hideDialog()},dialogCancelHandle:function(){var n=this.data.dialog.onCancel;n&&n(),this.hideDialog()},hideDialog:function(){var n=this.data.dialog;n.show=!1,this.setData({dialog:n,type:null})},open:function(n){var o=n||{},a=o.title,t=o.content,i=o.confirm,l=o.onOk,e=o.cancel,c=o.onCancel,s=o.type;this.setData({type:s}),this.showDialog(a,t,i,l,e,c)},showDialog:function(n,o,a,t,i,l){var e=!1;i&&(e=!0),this.setData({dialog:{title:n,content:o,confirm:a,onOk:t,show:!0,showCancel:e,cancel:i,onCancel:l}})}}});
},{isPage:false,isComponent:true,currentFile:'food/components/dialog/dialog.js'});require("food/components/dialog/dialog.js");