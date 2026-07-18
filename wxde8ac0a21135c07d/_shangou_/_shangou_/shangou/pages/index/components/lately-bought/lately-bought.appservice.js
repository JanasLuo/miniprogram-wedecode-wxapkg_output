$gwx56_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_108 || [];
function gz$gwx56_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'latelyBoughtPoi']],[3,'length']],[1,0]])
Z([3,'lately-bought-container'])
Z([[7],[3,'latelyBoughtPoi']])
Z([[7],[3,'index']])
Z([3,'lately-bought-item'])
Z([3,'left'])
Z([3,'onTapPoi'])
Z([a,[3,'left-top observer'],z[3]])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([1,1])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z([3,'lately-bought-image'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'pic_url']],[1,'https://p0.meituan.net/waimaiwxapp/ce792d8dfebbd0b0037ebb4892199a362940.png']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'label_info']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'label_info']],[3,'length']],[1,0]]])
Z([[12],[[7],[3,'getLabelInfo']],[[5],[[6],[[7],[3,'item']],[3,'label_info']]]])
Z([1,false])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'latelyBoughtPoi']],[3,'length']],[1,1]],[1,true],[1,false]])
Z([[6],[[7],[3,'item']],[3,'lately_bought_product']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_108=true;
var x=['./shangou/pages/index/components/lately-bought/lately-bought.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_108_1()
var oHGB=_v()
_(r,oHGB)
if(_oz(z,0,e,s,gg)){oHGB.wxVkey=1
var cIGB=_mz(z,'scroll-view',['scrollX',-1,'class',1],[],e,s,gg)
var oJGB=_v()
_(cIGB,oJGB)
var lKGB=function(tMGB,aLGB,eNGB,gg){
var oPGB=_n('view')
_rz(z,oPGB,'class',4,tMGB,aLGB,gg)
var xQGB=_n('view')
_rz(z,xQGB,'class',5,tMGB,aLGB,gg)
var fSGB=_mz(z,'view',['catchtap',6,'class',1,'data-index',2,'data-poi-id-str',3,'data-poiid',4,'data-position',5,'data-scheme',6],[],tMGB,aLGB,gg)
var cTGB=_mz(z,'image',['class',13,'src',1],[],tMGB,aLGB,gg)
_(fSGB,cTGB)
_(xQGB,fSGB)
var oRGB=_v()
_(xQGB,oRGB)
if(_oz(z,15,tMGB,aLGB,gg)){oRGB.wxVkey=1
var hUGB=_mz(z,'discount-info',['discountList',16,'showArrow',1],[],tMGB,aLGB,gg)
_(oRGB,hUGB)
}
oRGB.wxXCkey=1
oRGB.wxXCkey=3
_(oPGB,xQGB)
var oVGB=_mz(z,'bought-product',['isOne',18,'latelyBoughtProduct',1],[],tMGB,aLGB,gg)
_(oPGB,oVGB)
_(eNGB,oPGB)
return eNGB
}
oJGB.wxXCkey=4
_2z(z,2,lKGB,e,s,gg,oJGB,'item','index','{{index}}')
_(oHGB,cIGB)
}
oHGB.wxXCkey=1
oHGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/pages/index/components/lately-bought/lately-bought.wxml'] = [$gwx56_XC_108, './shangou/pages/index/components/lately-bought/lately-bought.wxml'];else __wxAppCode__['shangou/pages/index/components/lately-bought/lately-bought.wxml'] = $gwx56_XC_108( './shangou/pages/index/components/lately-bought/lately-bought.wxml' );
	;__wxRoute = "shangou/pages/index/components/lately-bought/lately-bought";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/pages/index/components/lately-bought/lately-bought.js";define("shangou/pages/index/components/lately-bought/lately-bought.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=(e(require("../../../../app.js")),require("../../../../adapter/index.js")),i=require("../../../../api/analytics.js"),a=e(require("../../../../utils/urlUtils.js")),r=e(require("../../../../utils/get-poi-id.js")),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});Component({data:{maxWidth:0},properties:{latelyBoughtPoi:{type:Array,value:[]}},created:function(){this.observer=[]},ready:function(){var e=this;(this.data.latelyBoughtPoi.forEach((function(a,o){e.observer[o]=e.createIntersectionObserver(),e.observer[o].relativeToViewport().observe(".observer".concat(o),(function(a){var n=a.dataset;t.globalData.homePageCid?(0,i.event)({event_type:"view",val_bid:"b_waimai_h0jv7atf_mv",val_lab:{poi_id:(0,r.default)(n.poiid,n.poiIdStr),index:n.index}}):t.eventBus.on("homePageCidComplete",(function(){(0,i.event)({event_type:"view",val_bid:"b_waimai_h0jv7atf_mv",val_lab:{poi_id:(0,r.default)(n.poiid,n.poiIdStr),index:n.index}})})),e.observer[o].disconnect()}))})),this.data.maxWidth)||this.createSelectorQuery().select(".lately-bought-name").boundingClientRect((function(t){t&&t.width&&e.setData({maxWidth:750*t.width/o.getSystemInfoSync().windowWidth+84})})).exec()},methods:{onTapPoi:function(e){var o=e.currentTarget.dataset,n=t.wxAPI.navigateTo;(0,i.event)({event_type:"click",val_bid:"b_waimai_i48700tt_mc",val_lab:{poi_id:(0,r.default)(o.poiid,o.poiIdStr),spu_id:"",index:o.index,custom:{position:o.position}}}),this.triggerEvent("onTapPoi"),n({url:(0,a.default)("/pages/restaurant/restaurant",{poi_id:o.poiid,poi_id_str:o.poiIdStr})})}}});
},{isPage:false,isComponent:true,currentFile:'shangou/pages/index/components/lately-bought/lately-bought.js'});require("shangou/pages/index/components/lately-bought/lately-bought.js");