$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popupContainer'])
Z([[7],[3,'popupContainerStyle']])
Z([3,'title'])
Z([3,'content'])
Z([[2,'||'],[[7],[3,'showCancelBtn']],[[7],[3,'showConfirmBtn']]])
Z([3,'wxPopupBtnList'])
Z([[7],[3,'showCancelBtn']])
Z([[7],[3,'showConfirmBtn']])
Z(z[5])
Z([[7],[3,'showCloseBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var x5=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var c8=_n('slot')
_rz(z,c8,'name',2,e,s,gg)
_(x5,c8)
var h9=_n('slot')
_rz(z,h9,'name',3,e,s,gg)
_(x5,h9)
var o6=_v()
_(x5,o6)
if(_oz(z,4,e,s,gg)){o6.wxVkey=1
var o0=_n('view')
_rz(z,o0,'class',5,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,6,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,7,e,s,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(o6,o0)
}
var lCB=_n('slot')
_rz(z,lCB,'name',8,e,s,gg)
_(x5,lCB)
var f7=_v()
_(x5,f7)
if(_oz(z,9,e,s,gg)){f7.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/popup/index.wxml'] = [$gwx_XC_3, './components/popup/index.wxml'];else __wxAppCode__['components/popup/index.wxml'] = $gwx_XC_3( './components/popup/index.wxml' );
	;__wxRoute = "components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/popup/index.js";define("components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},properties:{showCloseBtn:{type:Boolean,value:!0},showCancelBtn:{type:Boolean,value:!1},showConfirmBtn:{type:Boolean,value:!1},cancelBtnText:{type:String,value:"取消"},confirmBtnText:{type:String,value:"确定"},popupContainerStyle:{type:String,value:""}},data:{flag:!0},ready:function(){console.log(this.data)},methods:{hidePopup:function(){this.setData({flag:!0})},showPopup:function(){this.setData({flag:!1})},_error:function(){this.triggerEvent("error")},_success:function(){this.triggerEvent("success")}}});
},{isPage:false,isComponent:true,currentFile:'components/popup/index.js'});require("components/popup/index.js");