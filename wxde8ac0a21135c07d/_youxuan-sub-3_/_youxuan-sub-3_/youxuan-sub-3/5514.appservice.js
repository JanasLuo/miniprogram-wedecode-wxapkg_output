$gwx40_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_48 || [];
function gz$gwx40_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'useNativeMode']])
Z([3,'textarea'])
Z([a,[[7],[3,'textAreaStyle']],[3,' display: '],[[2,'?:'],[[7],[3,'elFake']],[1,'block'],[1,'none']]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_48=true;
var x=['./youxuan-sub-3/5514.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_48_1()
var c2U=_v()
_(r,c2U)
if(_oz(z,0,e,s,gg)){c2U.wxVkey=1
var h3U=_mz(z,'scroll-view',['class',1,'style',1],[],e,s,gg)
_(c2U,h3U)
}
c2U.wxXCkey=1
c2U.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/5514.wxml'] = [$gwx40_XC_48, './youxuan-sub-3/5514.wxml'];else __wxAppCode__['youxuan-sub-3/5514.wxml'] = $gwx40_XC_48( './youxuan-sub-3/5514.wxml' );
	;__wxRoute = "youxuan-sub-3/5514";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/5514.js";define("youxuan-sub-3/5514.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./b8a1.js")(t),o=e();i({properties:{overlimitTip:{type:String,value:""},maxlength:{type:Number,value:140},placeholder:{type:String,value:""},disabled:{type:Boolean,value:!1},placeholderStyle:{type:String,value:""},placeholderClass:{type:String,value:""},fixed:{type:Boolean,value:!1},cursorSpacing:{type:Number,value:140},autoFocus:{type:Boolean,value:!1},useNativeMode:{type:Boolean,value:!0},containerStyle:{type:String,value:""},textAreaStyle:{type:String,value:""},countStyle:{type:String,value:""},value:{type:String,value:""},adjustPosition:{type:Boolean,value:!0},showConfirmBar:{type:Boolean,value:!0}},data:{elFake:!1,iptValue:""},ready:function(){this.iptTik=0,this.popupShowCount=0,this.popupHideCount=0,o.$event.on(o.$event.CONTANTS.POPUP_SHOW,this.onPopupShowChange(!0)),o.$event.on(o.$event.CONTANTS.POPUP_HIDE,this.onPopupShowChange(!1))},methods:{onFocus:function(e){this.triggerEvent("focus",e)},onBlur:function(e){this.triggerEvent("blur",e)},onkeyboardheightchange:function(e){this.triggerEvent("keyboardheightchange",e.detail)},onInput:function(e){var t=this,i=e.detail.value,n=this.data,a=n.maxlength,u=n.overlimitTip;this.triggerEvent("input",{value:i}),i.length===a?this.reachLimit?o.page().toast(u||"不得输入超过"+a+"字"):this.reachLimit=!0:this.reachLimit=!1,clearTimeout(this.iptTik),this.iptTik=setTimeout((function(){t.setData({iptValue:i})}),200)},onPopupShowChange:function(e){var t=this;return function(){e?t.popupShowCount++:t.popupHideCount++,t.replaceElement(t.popupShowCount>t.popupHideCount)}},replaceElement:function(e){this.setData({elFake:e})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/5514.js'});require("youxuan-sub-3/5514.js");