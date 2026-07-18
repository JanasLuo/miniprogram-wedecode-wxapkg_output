$gwx_XC_113=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_113 || [];
function gz$gwx_XC_113_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_113_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_113_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_113_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'ruleDetail']],[3,'refundRules']],[3,'length']])
Z([3,'rule-table'])
Z([[6],[[7],[3,'ruleDetail']],[3,'showName']])
Z([[6],[[7],[3,'ruleDetail']],[3,'refundRules']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'currentUse']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_113_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_113_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_113=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_113=true;
var x=['./pages/show/components/refund-rule/refund-table/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_113_1()
var tMNB=_v()
_(r,tMNB)
if(_oz(z,0,e,s,gg)){tMNB.wxVkey=1
var eNNB=_n('view')
_rz(z,eNNB,'class',1,e,s,gg)
var bONB=_v()
_(eNNB,bONB)
if(_oz(z,2,e,s,gg)){bONB.wxVkey=1
}
var oPNB=_v()
_(eNNB,oPNB)
var xQNB=function(fSNB,oRNB,cTNB,gg){
var oVNB=_v()
_(cTNB,oVNB)
if(_oz(z,5,fSNB,oRNB,gg)){oVNB.wxVkey=1
}
oVNB.wxXCkey=1
return cTNB
}
oPNB.wxXCkey=2
_2z(z,3,xQNB,e,s,gg,oPNB,'item','index','index')
bONB.wxXCkey=1
_(tMNB,eNNB)
}
tMNB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_113";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_113();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/refund-rule/refund-table/index.wxml'] = [$gwx_XC_113, './pages/show/components/refund-rule/refund-table/index.wxml'];else __wxAppCode__['pages/show/components/refund-rule/refund-table/index.wxml'] = $gwx_XC_113( './pages/show/components/refund-rule/refund-table/index.wxml' );
	;__wxRoute = "pages/show/components/refund-rule/refund-table/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/refund-rule/refund-table/index.js";define("pages/show/components/refund-rule/refund-table/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var u in t)Object.prototype.hasOwnProperty.call(t,u)&&(e[u]=t[u])}return e};getApp().MovieComponent({properties:{dataSource:{type:Object,value:{}}},data:{FeeCalculateTypeMap:{0:"无",16:"票款",17:"实付票款",32:"每单",33:"每张票"},FeeCalculateTypes:{NONE:0,RADIO:1,AMOUNT:2,RADIO_TICKET:16,RADIO_ACTUAL_TICKET:17,AMOUNT_ORDER:32,AMOUNT_TICKET:33},ruleDetail:{}},attached:function(){var a=this,t=this.properties.dataSource,u={showName:t.showNames&&t.showNames.join(", "),refundRules:t.refundRules.map((function(t){return e({},t,{ruleName:a.getRefundRuleName(t.feeCalculateType,t.feeCalculateValue,t.refundType)})}))||[]};this.setData({ruleDetail:u})},methods:{getRefundRuleName:function(e,a,t){var u="/";return e===this.data.FeeCalculateTypes.NONE?u="免费退票":e===this.data.FeeCalculateTypes.RADIO_TICKET||e===this.data.FeeCalculateTypes.RADIO_ACTUAL_TICKET?(u="扣除"+this.data.FeeCalculateTypeMap[e]+(a||0)+"%",1===t&&(u+=" ，不退快递费")):u=this.data.FeeCalculateTypeMap[e]+"扣除"+(a||0)+"元",u}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/refund-rule/refund-table/index.js'});require("pages/show/components/refund-rule/refund-table/index.js");