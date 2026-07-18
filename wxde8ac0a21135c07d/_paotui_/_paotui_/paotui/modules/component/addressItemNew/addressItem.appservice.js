$gwx102_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_6 || [];
function gz$gwx102_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'debounce'])
Z([3,'addressBox'])
Z([3,'handleAddressContentTap-1000'])
Z([[7],[3,'hasAddress']])
Z([3,'addressContent'])
Z([3,'wrapper'])
Z([[2,'==='],[[7],[3,'fromPage']],[1,'index']])
Z([3,'icon-image'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'iconType']],[1,1]],[1,'https://p0.meituan.net/paotui/kd8rekqr8j8.png'],[1,'https://p0.meituan.net/paotui/kdr2t67atga.png']])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'addressInfo']],[3,'name']],[[6],[[7],[3,'addressInfo']],[3,'phone']]],[[6],[[7],[3,'addressInfo']],[3,'placeholder']]])
Z([a,[3,'addressContact '],[[7],[3,'fromPage']],[3,' '],[[2,'?:'],[[7],[3,'contactErrorClass']],[1,'contactErrorClass'],[1,'']]])
Z([a,[[7],[3,'contactStyle']],[3,'; color: '],[[2,'?:'],[[6],[[7],[3,'addressInfo']],[3,'phone']],[1,'#666'],[1,'#999']]])
Z([[2,'||'],[[6],[[7],[3,'addressInfo']],[3,'name']],[[6],[[7],[3,'addressInfo']],[3,'placeholder']]])
Z([[6],[[7],[3,'addressInfo']],[3,'phone']])
Z([[7],[3,'errorTip']])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'?:'],[[2,'==='],[[7],[3,'iconType']],[1,1]],[1,'https://p0.meituan.net/paotui/kunpv33jh9.png'],[1,'https://p1.meituan.net/paotui/kunpyddfon7.png']])
Z([[2,'&&'],[[7],[3,'hasAddressNoteBox']],[[7],[3,'hasAddressNote']]])
Z(z[0])
Z([3,'addressNoteBox'])
Z([3,'handleAddressNoteTap-1000'])
Z([3,'address-icon-right'])
Z([3,'https://p0.meituan.net/paotui/kdjs02fmypt.png'])
Z([[7],[3,'hasArrow']])
Z([3,'optimizeAddressArrow'])
Z([3,'https://p0.meituan.net/paotui/kujpsplj3pj.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'fromPage']],[1,'orderConfirm']],[[2,'==='],[[7],[3,'iconType']],[1,2]]],[[2,'||'],[[7],[3,'hasAddress']],[[2,'!'],[[7],[3,'shouldShowShadow']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_6=true;
var x=['./paotui/modules/component/addressItemNew/addressItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_6_1()
var tWE=_mz(z,'view',['bind:tap',0,'class',1,'data-tap-method',1],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,3,e,s,gg)){eXE.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',4,e,s,gg)
var c4E=_n('view')
_rz(z,c4E,'class',5,e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,6,e,s,gg)){h5E.wxVkey=1
}
else{h5E.wxVkey=2
var o6E=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(h5E,o6E)
}
h5E.wxXCkey=1
h5E.wxXCkey=3
_(x1E,c4E)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,9,e,s,gg)){o2E.wxVkey=1
var c7E=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,12,e,s,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(c7E,l9E)
if(_oz(z,13,e,s,gg)){l9E.wxVkey=1
}
o8E.wxXCkey=1
l9E.wxXCkey=1
_(o2E,c7E)
}
var f3E=_v()
_(x1E,f3E)
if(_oz(z,14,e,s,gg)){f3E.wxVkey=1
}
o2E.wxXCkey=1
f3E.wxXCkey=1
_(eXE,x1E)
}
else{eXE.wxVkey=2
var a0E=_n('view')
_rz(z,a0E,'class',15,e,s,gg)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,16,e,s,gg)){tAF.wxVkey=1
}
else{tAF.wxVkey=2
var eBF=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(tAF,eBF)
}
tAF.wxXCkey=1
tAF.wxXCkey=3
_(eXE,a0E)
}
var bYE=_v()
_(tWE,bYE)
if(_oz(z,19,e,s,gg)){bYE.wxVkey=1
var bCF=_mz(z,'view',['catch:tap',20,'class',1,'data-tap-method',2],[],e,s,gg)
var oDF=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(bCF,oDF)
_(bYE,bCF)
}
var oZE=_v()
_(tWE,oZE)
if(_oz(z,25,e,s,gg)){oZE.wxVkey=1
var xEF=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(oZE,xEF)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
eXE.wxXCkey=3
bYE.wxXCkey=1
bYE.wxXCkey=3
oZE.wxXCkey=1
oZE.wxXCkey=3
_(r,tWE)
var aVE=_v()
_(r,aVE)
if(_oz(z,28,e,s,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/addressItemNew/addressItem.wxml'] = [$gwx102_XC_6, './paotui/modules/component/addressItemNew/addressItem.wxml'];else __wxAppCode__['paotui/modules/component/addressItemNew/addressItem.wxml'] = $gwx102_XC_6( './paotui/modules/component/addressItemNew/addressItem.wxml' );
	;__wxRoute = "paotui/modules/component/addressItemNew/addressItem";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/addressItemNew/addressItem.js";define("paotui/modules/component/addressItemNew/addressItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../customComponent.js")),t=function(e){return e.address};(0,e.default)({properties:{address:{type:Object,value:{},observer:function(e){this.addressInit(e),this.setData({hasAddress:!(!e||!t(e))})}},shouldShowShadow:{type:Boolean,value:!1},addressErrorClass:{type:Boolean,value:!1},contactErrorClass:{type:Boolean,value:!1},fromPage:{type:String,value:""},pageMode:{type:String,value:""},errorTip:{type:String,value:""},addressStyle:{type:String,value:""},contactStyle:{type:String,value:""},iconType:{type:Number,value:""},hasAddressNote:{type:Boolean,value:!1},placeholder:{type:String,value:""},nearby:{type:Boolean,value:!1},encryption:{type:Boolean,value:!1},hasAddressNoteBox:{type:Boolean,value:!0},hasArrow:{type:Boolean,value:!1}},data:{hasAddress:!1,addressInfo:{}},ready:function(){this.addressInit(this.data.address)},methods:{handleAddressNoteTap:function(){this.triggerEvent("tapAddressNote")},handleAddressContentTap:function(){this.triggerEvent("tapAddressContent")},addressInit:function(e){var t=Object.assign({},e);this.data.encryption&&t.phone&&(t.phone=t.phone.replace(/^(\d{3})\d{4}(\d+)/,"$1****$2")),this.setData({addressInfo:t})}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/addressItemNew/addressItem.js'});require("paotui/modules/component/addressItemNew/addressItem.js");