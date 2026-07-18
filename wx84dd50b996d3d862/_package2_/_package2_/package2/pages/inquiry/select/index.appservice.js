$gwx6_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_23 || [];
function gz$gwx6_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'barTitle']])
Z([[7],[3,'listdata']])
Z([3,'index'])
Z([3,'itemTap'])
Z([3,'list-item'])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'selindex']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_23=true;
var x=['./package2/pages/inquiry/select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_23_1()
var bQF=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,bQF)
var oRF=_v()
_(r,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_mz(z,'view',['bindtap',3,'class',1,'data-index',2],[],fUF,oTF,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,6,fUF,oTF,gg)){cYF.wxVkey=1
}
cYF.wxXCkey=1
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=2
_2z(z,1,xSF,e,s,gg,oRF,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry/select/index.wxml'] = [$gwx6_XC_23, './package2/pages/inquiry/select/index.wxml'];else __wxAppCode__['package2/pages/inquiry/select/index.wxml'] = $gwx6_XC_23( './package2/pages/inquiry/select/index.wxml' );
	;__wxRoute = "package2/pages/inquiry/select/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry/select/index.js";define("package2/pages/inquiry/select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty");Page({data:{},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_buycar_select_pv",e),this.data.seriesid=e.seriesid,this.setData({barTitle:e.pagename||"",selindex:e.selindex,listdata:e.listdata.split(","),typename:e.typename})},onShow:function(){try{getApp().ah_stat().pvBegin("package2/pages/inquiry/select/index")}catch(e){}},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/select/index",{seriesid:this.data.seriesid})}catch(e){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/select/index",{seriesid:this.data.seriesid})}catch(e){}},itemTap:function(t){var a=t.currentTarget.dataset.index;this.setData({selindex:a});var i=getCurrentPages();i[i.length-2].setData(e({},"".concat(this.data.typename),a+1))}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry/select/index.js'});require("package2/pages/inquiry/select/index.js");