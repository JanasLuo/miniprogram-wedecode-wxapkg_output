$gwx67_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_9 || [];
function gz$gwx67_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShowByPortm']],[[7],[3,'isShowByAb']]])
Z([3,'goToMedicalWebview'])
Z([[7],[3,'style']])
Z([3,'reportEntry'])
Z([3,'medical-kit'])
Z([3,'medical-icon'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'medicalKit']],[3,'icon']])
Z([[7],[3,'showBubble']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_9=true;
var x=['./waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_9_1()
var fUF=_v()
_(r,fUF)
if(_oz(z,0,e,s,gg)){fUF.wxVkey=1
var cVF=_mz(z,'view',['bind:tap',1,'style',1],[],e,s,gg)
var hWF=_mz(z,'midas-simple',['bind:impressionend',3,'groupName',1],[],e,s,gg)
var cYF=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(hWF,cYF)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,8,e,s,gg)){oXF.wxVkey=1
}
oXF.wxXCkey=1
_(cVF,hWF)
_(fUF,cVF)
}
fUF.wxXCkey=1
fUF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.wxml'] = [$gwx67_XC_9, './waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.wxml'] = $gwx67_XC_9( './waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.js";define("waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../waimai-mt/mt-app-adaptor.js"),t=e.Component,a=e.wx,i=require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),r=i(require("../../../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),s=require("./medical-kit.outlet.js"),n=i(require("../../../../../npm/@wmfe/portm-wxapp/dist/portm-wxapp.js")),o=require("../../../../../waimai-mt/utils/lx.js"),u=require("../../../../../waimai-mt/components/midas-simple/outlet.js"),l=require("../../../../../waimai-mt/api/wx.js").storage,c=l.getItem,m=l.setItem,b=function(e){o.lxMge.view({val_bid:e,cid:"c_hgowsqb",order_st:"",abtest:"",activity_id:11})},w=function(e){o.lxMge.click({val_bid:e,cid:"c_hgowsqb",order_st:"",abtest:"",activity_id:11})},d=function(){b("b_waimai_sg_xkzhku6o_mv")},p=function(){w("b_waimai_sg_xkzhku6o_mc")};t({properties:{showBubbleByOuter:{type:Boolean,value:!0},pageName:{type:String,value:""}},data:{isShowByPortm:!1,isShowByAb:!1,showBubble:!1,medicalKit:{icon:"",link:"",bubble:""}},attached:function(){var e=this;u.clearImpression("reportEntry");var t=n.default.getData().order_info_medical_kit,a=void 0===t?{}:t;c("medical_kit_"+this.data.pageName,"").then((function(t){var i;return r.default.async((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=t.data,n.t0=e,n.t1=!!a.link&&!!a.icon,n.t2=(0,s.isShowByAb)(),n.t3=a,n.t4=e.data.showBubbleByOuter&&a.bubble,!n.t4){n.next=10;break}return n.next=9,r.default.awrap((0,s.isShowBubble)(i));case 9:n.t4=n.sent;case 10:n.t5=n.t4,n.t6={isShowByPortm:n.t1,isShowByAb:n.t2,medicalKit:n.t3,showBubble:n.t5},n.t0.setData.call(n.t0,n.t6);case 13:case"end":return n.stop()}}))}))},methods:{reportEntry:function(){d()},goToMedicalWebview:function(){var e,t,i,s,n,o;return r.default.async((function(u){for(;;)switch(u.prev=u.next){case 0:return e=this.data,t=e.pageName,i=e.showBubble,s=e.medicalKit.link,p(),u.next=4,r.default.awrap(c("UUID",""));case 4:n=u.sent,(o=n.data)&&m("medical_kit_"+t,o),i&&this.setData({showBubble:!1}),a.navigateTo({url:"/pages/web-view/web-view?type=REDIRECT&webviewUrl="+encodeURIComponent(s)});case 9:case"end":return u.stop()}}),null,this)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.js'});require("waimai-mt-sub-2/packages/order/components/medical-kit/medical-kit.js");