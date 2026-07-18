$gwx18_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_2 || [];
function gz$gwx18_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[2,'!=='],[[7],[3,'mode']],[1,'coverView']])
Z([3,'modal'])
Z([3,'content'])
Z([[7],[3,'contentStyle']])
Z([[7],[3,'content']])
Z([3,'buttons'])
Z([[7],[3,'showCancel']])
Z([[2,'!'],[[7],[3,'customConfirm']]])
Z([3,'confirm-view'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_2=true;
var x=['./modules/trails/components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_2_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
if(_oz(z,1,e,s,gg)){cT.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',2,e,s,gg)
var oV=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,5,e,s,gg)){cW.wxVkey=1
}
var oX=_n('slot')
_(oV,oX)
cW.wxXCkey=1
_(hU,oV)
var lY=_n('view')
_rz(z,lY,'class',6,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,7,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,8,e,s,gg)){t1.wxVkey=1
}
else{t1.wxVkey=2
var e2=_n('slot')
_rz(z,e2,'name',9,e,s,gg)
_(t1,e2)
}
aZ.wxXCkey=1
t1.wxXCkey=1
_(hU,lY)
_(cT,hU)
}
else{cT.wxVkey=2
}
cT.wxXCkey=1
}
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/components/modal/modal.wxml'] = [$gwx18_XC_2, './modules/trails/components/modal/modal.wxml'];else __wxAppCode__['modules/trails/components/modal/modal.wxml'] = $gwx18_XC_2( './modules/trails/components/modal/modal.wxml' );
	;__wxRoute = "modules/trails/components/modal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/components/modal/modal.js";define("modules/trails/components/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/defineProperty"),e="",n="",o=!0,i="取消",s="#000000",c="确定",a="#576B95",r=null,l=null,m=function(t){return function(t){return/^#?([a-f0-9]{6}|[a-f0-9]{3})$/.test(t)}(t)?("#"===t[0]?t:"#".concat(t)).toUpperCase():""};Component(t(t(t(t(t(t({options:{multipleSlots:!0},properties:{customConfirm:{type:Boolean,value:!1},contentStyle:{type:String}},data:{visible:!1,title:e,content:n,showCancel:o,cancelText:i,cancelColor:s,confirmText:c,confirmColor:a,success:r,complete:l},methods:{show:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(!this.data.visible){var p=function(t,e){return t||e},u=t||{},f=u.title,C=u.content,d=u.showCancel,h=u.cancelText,v=u.cancelColor,b=u.confirmText,y=u.confirmColor,g=u.success,x=u.complete;this.setData({visible:!0,title:p(f,e),content:p(C,n),showCancel:void 0===d?o:!!d,cancelText:"string"==typeof h?h.substring(0,4):i,cancelColor:p(m(v),s),confirmText:"string"==typeof b?b.substring(0,4):c,confirmColor:p(m(y),a),success:p(g,r),complete:p(x,l)})}},hide:function(){this.setData({visible:!1})},onCancel:function(){this.onSuccess(!1)},onConfirm:function(){this.onSuccess(!0)},onSuccess:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.data.visible){this.hide();var e=this.data,n=e.success,o=e.complete;"function"==typeof n&&n({confirm:t}),"function"==typeof o&&o({confirm:t,success:!0,errMsg:"ok"})}}},tmsAutoReport:!0,tmsReportEvents:[{name:"onCancel",type:"bind:tap"},{name:"onConfirm",type:"bind:tap"}],tmsComponentName:"modal"},"tmsAutoReport",!0),"tmsReportEvents",[{name:"onCancel",type:"bind:tap"},{name:"onConfirm",type:"bind:tap"}]),"tmsComponentName","modal"),"tmsAutoReport",!0),"tmsReportEvents",[{name:"onCancel",type:"bind:tap"},{name:"onConfirm",type:"bind:tap"}]),"tmsComponentName","modal"));
},{isPage:false,isComponent:true,currentFile:'modules/trails/components/modal/modal.js'});require("modules/trails/components/modal/modal.js");