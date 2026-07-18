$gwx_XC_197=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_197 || [];
function gz$gwx_XC_197_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_197_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_197_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_197_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'goToStudentDetailPage'])
Z([3,'card'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'student']],[3,'studentInfo']],[3,'avatarUrl']])
Z([3,'onApplySuccess'])
Z([[7],[3,'launchApplicationDialog']])
Z([[7],[3,'student']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_197_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_197_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_197=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_197=true;
var x=['./pages/worktable/components/StudentCard/StudentCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_197_1()
var fG7B=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var cH7B=_mz(z,'oss-image',['mode',2,'url',1],[],e,s,gg)
_(fG7B,cH7B)
_(r,fG7B)
var hI7B=_mz(z,'launch-application-dialog',['bind:applySuccess',4,'show',1,'student',2],[],e,s,gg)
_(r,hI7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_197";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_197();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/worktable/components/StudentCard/StudentCard.wxml'] = [$gwx_XC_197, './pages/worktable/components/StudentCard/StudentCard.wxml'];else __wxAppCode__['pages/worktable/components/StudentCard/StudentCard.wxml'] = $gwx_XC_197( './pages/worktable/components/StudentCard/StudentCard.wxml' );
	;__wxRoute = "pages/worktable/components/StudentCard/StudentCard";__wxRouteBegin = true;__wxAppCurrentFile__="pages/worktable/components/StudentCard/StudentCard.js";define("pages/worktable/components/StudentCard/StudentCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{student:Object},options:{styleIsolation:"apply-shared"},data:{show:!1,launchApplicationDialog:!1},methods:{goToStudentDetailPage:function(){var t=this.data.student.studentInfo.studentUserId;wx.navigateTo({url:"/pages/worktable/studentDetails/studentDetails?studentUserId="+t})},handleOpenApplyDialog:function(){this.setData({launchApplicationDialog:!0}),this.triggerEvent("apply")},onApplySuccess:function(){this.triggerEvent("applySuccess")},onMakePhoneCall:function(){wx.makePhoneCall({phoneNumber:this.data.student.studentInfo.mobile})}}});
},{isPage:false,isComponent:true,currentFile:'pages/worktable/components/StudentCard/StudentCard.js'});require("pages/worktable/components/StudentCard/StudentCard.js");