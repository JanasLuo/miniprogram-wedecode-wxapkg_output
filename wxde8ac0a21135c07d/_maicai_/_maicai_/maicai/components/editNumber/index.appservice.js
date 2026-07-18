$gwx61_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_25 || [];
function gz$gwx61_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'edit-number '],[[7],[3,'size']]])
Z([3,'tapSubtractBtn'])
Z([3,'edit-number-subtract edit-number-image hairline--surround'])
Z([[2,'?:'],[[7],[3,'skuSellOut']],[1,''],[1,'subtract']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'minNum']],[[2,'<='],[[7],[3,'count']],[[7],[3,'minNum']]]],[[7],[3,'displaySpecialText']]])
Z([3,'image'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/edit-number-disable_subtract.7862e8.png'])
Z(z[5])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/edit-number_subtract.9686e1.png'])
Z([3,'tapAddBtn'])
Z([3,'edit-number-add edit-number-image hairline--surround with-add'])
Z([[2,'?:'],[[7],[3,'skuSellOut']],[1,''],[1,'add']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'||'],[[2,'==='],[[7],[3,'source']],[1,'popup']],[[2,'==='],[[7],[3,'source']],[1,'refund']]],[[2,'&&'],[[2,'!=='],[[7],[3,'maxNum']],[[2,'-'],[1,1]]],[[2,'>='],[[7],[3,'count']],[[7],[3,'maxNum']]]]],[[7],[3,'displaySpecialText']]],[[7],[3,'skuSellOut']]])
Z(z[5])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/edit-number-disable_add.17a3c6.png'])
Z(z[5])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/edit-number_add.72f970.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_25=true;
var x=['./maicai/components/editNumber/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_25_1()
var bYL=_n('view')
_rz(z,bYL,'class',0,e,s,gg)
var oZL=_mz(z,'view',['catchtap',1,'class',1,'data-type',2],[],e,s,gg)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,4,e,s,gg)){x1L.wxVkey=1
var o2L=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(x1L,o2L)
}
else{x1L.wxVkey=2
var f3L=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(x1L,f3L)
}
x1L.wxXCkey=1
x1L.wxXCkey=3
x1L.wxXCkey=3
_(bYL,oZL)
var c4L=_mz(z,'view',['catchtap',9,'class',1,'data-type',2],[],e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,12,e,s,gg)){h5L.wxVkey=1
var o6L=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(h5L,o6L)
}
else{h5L.wxVkey=2
var c7L=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(h5L,c7L)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
h5L.wxXCkey=3
_(bYL,c4L)
_(r,bYL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/editNumber/index.wxml'] = [$gwx61_XC_25, './maicai/components/editNumber/index.wxml'];else __wxAppCode__['maicai/components/editNumber/index.wxml'] = $gwx61_XC_25( './maicai/components/editNumber/index.wxml' );
	;__wxRoute = "maicai/components/editNumber/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/components/editNumber/index.js";define("maicai/components/editNumber/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../mt-app-adaptor").getApp,e=require("../../utils/component.js"),a=t();e({properties:{initialValue:{type:Number,observer:function(t){this.setData({count:+t}),this.initialValue=+t}},source:{type:String,value:"cart"},showPos:{type:String,value:""},size:{type:String,value:"small"},focus:{type:Boolean,value:!1,observer:function(t){t&&this.setData({selectionStart:0,selectionEnd:-1})}},changeStep:{type:Number,value:1,observer:function(t){this.setData({changeStep:+t})}},changeUnit:{type:String,value:""},useInput:{type:Boolean,value:!1},isProcess:{type:Boolean,value:!1},showPopUp:{type:Boolean,value:!1},canReduce:{type:Boolean,value:!0},minNum:{type:Number,observer:function(t){this.setData({minNum:+t||1})}},maxNum:{type:Number,value:-1,observer:function(t){this.setData({maxNum:+t})}},displaySpecialText:{type:String,value:"",observer:function(t){this.setData({displaySpecialText:t||""})}},skuSellOut:{type:Boolean,value:!1},displayType:{type:String,value:"sync"}},externalClasses:["unit-class"],data:{count:1,selectionStart:0,selectionEnd:-1},methods:{tapNumberUnit:function(){"popup"!==this.data.source&&(a.$lxLog.mc("b_chaoshi_d85wktfl_mc"),this.data.showPopUp?this.triggerEvent("togglePopUp"):a.page().toast("请点击加减号修改散装商品数量"))},tapAddBtn:function(){var t=this.data,e=t.count,s=t.changeStep,o=t.showPopUp,i=t.isProcess,n=t.maxNum,u=t.showPos,r=t.skuSellOut,c=t.displayType;if(!r){this.lxReport(u,"add");var p=parseFloat((e+s).toFixed(3));p>9999999&&a.page().toast("已达到最大可购买数量"),~n&&p>=n&&(p=n),o&&i?this.triggerEvent("togglePopUp"):("sync"===c&&this.setData({count:p,initialValue:p}),this.triggerEvent("change",{count:p,type:"add"})),this.triggerEvent("onEditNumber",{beforeCount:e,afterCount:p,action:"add"})}},tapSubtractBtn:function(){var t=this.data,e=t.count,s=t.changeStep,o=t.showPopUp,i=t.isProcess,n=t.canReduce,u=t.minNum,r=t.showPos,c=t.skuSellOut,p=t.displayType;if(!c){this.lxReport(r,"subtract");var l=parseFloat((e-s).toFixed(3));n&&(u&&l<=u?l=u:l<0&&"sync"===p&&(a.page().toast("商品数量最小为0"),l=0)),o&&i?this.triggerEvent("togglePopUp"):("sync"===p&&this.setData({count:l,initialValue:l}),this.triggerEvent("change",{count:l,type:"subtract"})),this.triggerEvent("onEditNumber",{beforeCount:e,afterCount:l,action:"subtract"})}},onInput:function(t){var e=t.detail.value;e&&Number.isNaN(+e)&&(a.page().toast("输入内容必须为数字"),e=""),this.setData({count:e?+e:0}),this.triggerEvent("change",{count:e?+e:0})},reset:function(){this.setData({count:this.initialValue})},lxReport:function(t,e){switch(e){case"add":"sku"===t?a.$lxLog.mc("b_chaoshi_g8nwrrfd_mc"):"process"===t&&a.$lxLog.mc("b_chaoshi_lnq89jvn_mc");break;case"subtract":"sku"===t?a.$lxLog.mc("b_chaoshi_z9zpwplc_mc"):"process"===t&&a.$lxLog.mc("b_chaoshi_6uceftm1_mc")}}}});
},{isPage:false,isComponent:true,currentFile:'maicai/components/editNumber/index.js'});require("maicai/components/editNumber/index.js");