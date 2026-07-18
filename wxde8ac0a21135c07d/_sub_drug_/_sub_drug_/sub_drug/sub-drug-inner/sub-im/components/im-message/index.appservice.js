$gwx59_XC_101=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_101 || [];
function gz$gwx59_XC_101_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_101_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_101_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_101_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'msgData']])
Z([3,'index'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,17]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'btype']],[1,140]],[[2,'==='],[[6],[[7],[3,'item']],[3,'btype']],[1,141]]]])
Z([3,'msg-block'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'btype']],[1,140]],[[6],[[7],[3,'item']],[3,'data']]],[[2,'>='],[[6],[[6],[[6],[[7],[3,'item']],[3,'data']],[3,'response']],[3,'result']],[1,0]]])
Z([3,'eventHandleMsg'])
Z([[7],[3,'item']])
Z([[7],[3,'processData']])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'==='],[[6],[[6],[[7],[3,'msgConfig']],[[6],[[7],[3,'item']],[3,'type']]],[[6],[[7],[3,'item']],[3,'btype']]],[1,'msg-from-user']])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'==='],[[6],[[6],[[7],[3,'msgConfig']],[[6],[[7],[3,'item']],[3,'type']]],[[6],[[7],[3,'item']],[3,'btype']]],[1,'msg-from-doctor']])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'==='],[[6],[[6],[[7],[3,'msgConfig']],[[6],[[7],[3,'item']],[3,'type']]],[[6],[[7],[3,'item']],[3,'btype']]],[1,'msg-tip']])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'==='],[[6],[[6],[[7],[3,'msgConfig']],[[6],[[7],[3,'item']],[3,'type']]],[[6],[[7],[3,'item']],[3,'btype']]],[1,'msg-card']])
Z(z[5])
Z(z[6])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_101_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_101_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_101=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_101=true;
var x=['./sub_drug/sub-drug-inner/sub-im/components/im-message/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_101_1()
var oHGB=_v()
_(r,oHGB)
var cIGB=function(lKGB,oJGB,aLGB,gg){
var eNGB=_v()
_(aLGB,eNGB)
if(_oz(z,2,lKGB,oJGB,gg)){eNGB.wxVkey=1
var bOGB=_n('view')
_rz(z,bOGB,'class',3,lKGB,oJGB,gg)
var oPGB=_v()
_(bOGB,oPGB)
if(_oz(z,4,lKGB,oJGB,gg)){oPGB.wxVkey=1
var xQGB=_mz(z,'msg-from-user',['bind:eventListen',5,'msgData',1,'processData',2],[],lKGB,oJGB,gg)
_(oPGB,xQGB)
}
else{oPGB.wxVkey=2
var oRGB=_mz(z,'msg-from-doctor',['bind:eventListen',8,'msgData',1,'processData',2],[],lKGB,oJGB,gg)
_(oPGB,oRGB)
}
oPGB.wxXCkey=1
oPGB.wxXCkey=3
oPGB.wxXCkey=3
_(eNGB,bOGB)
}
else{eNGB.wxVkey=2
var fSGB=_v()
_(eNGB,fSGB)
if(_oz(z,11,lKGB,oJGB,gg)){fSGB.wxVkey=1
var cTGB=_mz(z,'msg-from-user',['bind:eventListen',12,'msgData',1,'processData',2],[],lKGB,oJGB,gg)
_(fSGB,cTGB)
}
else if(_oz(z,15,lKGB,oJGB,gg)){fSGB.wxVkey=2
var hUGB=_mz(z,'msg-from-doctor',['bind:eventListen',16,'msgData',1,'processData',2],[],lKGB,oJGB,gg)
_(fSGB,hUGB)
}
else if(_oz(z,19,lKGB,oJGB,gg)){fSGB.wxVkey=3
var oVGB=_mz(z,'msg-tip',['bind:eventListen',20,'msgData',1,'processData',2],[],lKGB,oJGB,gg)
_(fSGB,oVGB)
}
else if(_oz(z,23,lKGB,oJGB,gg)){fSGB.wxVkey=4
var cWGB=_mz(z,'msg-card',['bind:eventListen',24,'msgData',1,'processData',2],[],lKGB,oJGB,gg)
_(fSGB,cWGB)
}
fSGB.wxXCkey=1
fSGB.wxXCkey=3
fSGB.wxXCkey=3
fSGB.wxXCkey=3
fSGB.wxXCkey=3
}
eNGB.wxXCkey=1
eNGB.wxXCkey=3
eNGB.wxXCkey=3
return aLGB
}
oHGB.wxXCkey=4
_2z(z,0,cIGB,e,s,gg,oHGB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_101";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_101();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/sub-im/components/im-message/index.wxml'] = [$gwx59_XC_101, './sub_drug/sub-drug-inner/sub-im/components/im-message/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/sub-im/components/im-message/index.wxml'] = $gwx59_XC_101( './sub_drug/sub-drug-inner/sub-im/components/im-message/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/sub-im/components/im-message/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/sub-im/components/im-message/index.js";define("sub_drug/sub-drug-inner/sub-im/components/im-message/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),t=require("./config.js");Component({options:{multipleSlots:!0},properties:{healthQrcode:{type:Number,value:0,observer:function(e){var t="健康码";2===e?t="行程码":3===e&&(t="健康码、行程码"),this.setData({needHealthcode:1===e||3===e,needRoutecode:2===e||3===e,healthcodeTitle:t})}},msgData:{type:Object,value:{},observer:function(e){console.log(e,"-----newVal")}},processData:{type:Object,value:{}}},data:{healthcodeTitle:"健康码、行程码",msgConfig:t},methods:{handleExampleClick:function(){this.setData({showExamplePopup:!0})},eventHandleMsg:function(t){var o=t.detail;if("previewImg"!==o.action)this.triggerEvent("eventListen",o);else{var s=o.src,a=o.srcs,n=o.sceneToken,i=void 0===n?"dj-a26b3314d19dbbcb":n;s?e.previewImage({current:s,urls:a||[s],_mt:{sceneToken:i},showmenu:!0}):this.showTip("未找到图片展示")}}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/sub-im/components/im-message/index.js'});require("sub_drug/sub-drug-inner/sub-im/components/im-message/index.js");