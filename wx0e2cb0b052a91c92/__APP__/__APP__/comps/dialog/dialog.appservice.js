$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'dialog dialog-'],[[7],[3,'position']],[3,' '],[[2,'?:'],[[7],[3,'animation']],[[2,'+'],[1,'animation-'],[[7],[3,'position']]],[[2,'+'],[1,'none-animation-'],[[7],[3,'position']]]]])
Z([a,[3,'width:'],[[7],[3,'width']],[3,';max-width:'],[[7],[3,'width']],[3,';'],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'top']],[1,'border-top-left-radius: 0rpx;border-top-right-radius: 0rpx;'],[1,'']],[[2,'?:'],[[2,'==='],[[7],[3,'position']],[1,'bottom']],[1,'border-bottom-left-radius: 0rpx;border-bottom-right-radius: 0rpx;'],[1,'']]])
Z([[7],[3,'title']])
Z([3,'formSubmit'])
Z([3,'true'])
Z([3,'300'])
Z([[2,'||'],[[7],[3,'showConfirm']],[[7],[3,'showCancel']]])
Z([3,'dialog--footer'])
Z([[7],[3,'showCancel']])
Z([[7],[3,'showConfirm']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./comps/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_n('slot')
_(oB,oD)
var fE=_mz(z,'form',['bindsubmit',3,'reportSubmit',1,'reportSubmitTimeout',2],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',7,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(cF,hG)
}
cF.wxXCkey=1
_(oB,fE)
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comps/dialog/dialog.wxml'] = [$gwx_XC_0, './comps/dialog/dialog.wxml'];else __wxAppCode__['comps/dialog/dialog.wxml'] = $gwx_XC_0( './comps/dialog/dialog.wxml' );
	;__wxRoute = "comps/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="comps/dialog/dialog.js";define("comps/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:{type:String,value:"提示"},width:{type:String,value:"650rpx"},opacity:{type:Number,value:.4},closeOnClickModal:{type:Boolean,value:!1},animation:{type:Boolean,value:!0},confirmText:{type:String,value:"确定"},cancelText:{type:String,value:"取消"},confirmColor:{type:String,value:"#333333"},cancelColor:{type:String,value:"#999999"},confirmOpenType:{type:String,value:""},cancelOpenType:{type:String,value:""},showConfirm:{type:Boolean,value:!0},showCancel:{type:Boolean,value:!0},confirmBackgroundColor:{type:String,value:"#ffffff"},cancelBackgroundColor:{type:String,value:"#ffffff"},loading:{type:Boolean,value:!1},gatherFormId:{type:Boolean,value:!1},appParameter:{type:String,value:""},sessionFrom:{type:String,value:""},position:{type:String,value:"center"}},data:{},methods:{close:function(){this.triggerEvent("close")},cancel:function(){this.triggerEvent("cancel")},confirm:function(){this.triggerEvent("confirm")},touchMask:function(){this.data.closeOnClickModal&&this.close()},formSubmit:function(e){var t=e.detail.formId;/requestFormId:fail/.test(t)||this.triggerEvent("getFormId",{formId:t})},getUserinfo:function(e){this.triggerEvent("getuserinfo",e.detail)},contact:function(e){this.triggerEvent("contact")},getphonenumber:function(e){this.triggerEvent("getphonenumber",e.detail)},opensetting:function(){this.triggerEvent("opensetting")},launchapp:function(){this.triggerEvent("launchapp")},handleAgreePrivacyAuthorization:function(e){console.log("agree",e),this.triggerEvent("agree",e)}}});
},{isPage:false,isComponent:true,currentFile:'comps/dialog/dialog.js'});require("comps/dialog/dialog.js");