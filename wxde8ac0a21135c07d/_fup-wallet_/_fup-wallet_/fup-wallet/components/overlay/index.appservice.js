$gwx91_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_3 || [];
function gz$gwx91_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showOverlay']])
Z([3,'true'])
Z([3,'_b _c _d _Qa _Ra _Sa _Ta -fa'])
Z([3,'handleClickJump'])
Z([3,'-ha'])
Z([3,'-ja'])
Z([3,'widthFix'])
Z([[7],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_3=true;
var x=['./fup-wallet/components/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_3_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var hU=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oV=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(hU,oV)
_(cT,hU)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/components/overlay/index.wxml'] = [$gwx91_XC_3, './fup-wallet/components/overlay/index.wxml'];else __wxAppCode__['fup-wallet/components/overlay/index.wxml'] = $gwx91_XC_3( './fup-wallet/components/overlay/index.wxml' );
	;__wxRoute = "fup-wallet/components/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/components/overlay/index.js";define("fup-wallet/components/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");getApp();var i=require("../../utils/injections"),t=(i.wx,i.lxSDK),r=require("../../utils/url"),a=r.getAppCid,l=(r.getAppName,require("../../utils/util").bussinessPageJump),u=require("../../utils/enum").JumpType;Component({properties:{propsInfo:{type:Object,value:{},observer:function(e,i){e&&JSON.stringify(e)!==JSON.stringify(i)&&this.formatOverlayData(e)}},from:{type:String,value:""},utm_source:{type:String,value:""}},data:{showOverlay:!1,appId:null,image:null,jumpType:null,linkUrl:null},methods:{formatOverlayData:function(e){var i=e||{},r=i.appId,a=i.image,l=i.jumpType,s=i.linkUrl,o=!1;if(o=[u.NO_JUMP,u.CLOSE].includes(l)?!!a:!!(s&&l&&a),this.setData({appId:r,image:a,jumpType:l,linkUrl:s,showOverlay:o}),o){var p=this.getValLab();t.moduleView("b_fup_orohiorg_mv",p,{category:"fup"})}else this.triggerEvent("listenOverlayLoaded",{loaded:!0})},handleClickJump:function(){var i=this.data,r=i.linkUrl,s=i.jumpType;if(s!==u.CLOSE){if(s!==u.NO_JUMP&&r){var o=a(),p=this.getValLab();t&&t.setTag("fup",e({},o,Object.assign({bid:"b_fup_orohiorg_mc"},p))),t&&t.moduleClick("b_fup_orohiorg_mc",p,{category:"fup"}),this.hide(),l({path:r,ptype:s})}}else this.handleCloseOverlay()},handleCloseOverlay:function(){t&&t.moduleClick("b_fup_7acz6odg_mc",this.getValLab(),{category:"fup"}),this.hide()},hide:function(){this.setData({showOverlay:!1})},getValLab:function(){var e=(this.data.propsInfo||{}).trackingDTO,i=void 0===e?{}:e,t=i=i||{},r=t.bizId,a=t.configId;return{biz_id:r||"-999",from:this.data.from||"-999",utm_source:this.data.utm_source||"-999",config_id:a||"-999"}}}});
},{isPage:false,isComponent:true,currentFile:'fup-wallet/components/overlay/index.js'});require("fup-wallet/components/overlay/index.js");