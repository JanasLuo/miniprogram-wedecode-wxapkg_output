$gwx37_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_6 || [];
function gz$gwx37_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'card-item '],[[7],[3,'uiPosition']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,2]],[1,'package'],[1,'card']],[3,' '],[[2,'?:'],[[7],[3,'isConfirmDialog']],[1,'confirm-dialog'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isRecommend']],[1,'recommend'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'noSkin']],[1,'no-skin'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isRecommend']]],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,1]]],[[2,'!'],[[7],[3,'isConfirmDialog']]]],[[6],[[7],[3,'curCard']],[3,'leftTopTag']]])
Z([3,'card-left'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,2]],[[6],[[7],[3,'curCard']],[3,'couponPackageInfos']]])
Z([a,[3,'package-box '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'curCard']],[3,'couponPackageInfos']],[3,'length']],[1,2]],[1,'more'],[1,'']]])
Z([[6],[[7],[3,'curCard']],[3,'couponPackageInfos']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[6],[[7],[3,'curCard']],[3,'couponPackageDesc']])
Z([3,'card-detail'])
Z([[6],[[7],[3,'curCard']],[3,'commonRichRules']])
Z([a,[3,'rules '],[[2,'?:'],[[7],[3,'isConfirmDialog']],[1,'confirm'],[1,'']]])
Z([3,'idx'])
Z([3,'rule'])
Z(z[10])
Z(z[12])
Z([[2,'<'],[[7],[3,'idx']],[[2,'-'],[[6],[[6],[[7],[3,'curCard']],[3,'commonRichRules']],[3,'length']],[1,1]]])
Z([[2,'!'],[[7],[3,'isConfirmDialog']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,1]],[[7],[3,'isRecommend']]])
Z([3,'marketing-tab-box'])
Z([[6],[[7],[3,'curCard']],[3,'marketingTag2']])
Z([[8],'marketingTag',[[6],[[7],[3,'curCard']],[3,'marketingTag2']]])
Z([3,'marketing_tag'])
Z([[6],[[7],[3,'curCard']],[3,'marketingTag1']])
Z([[8],'marketingTag',[[6],[[7],[3,'curCard']],[3,'marketingTag1']]])
Z(z[22])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,1]],[[2,'!'],[[7],[3,'isRecommend']]]],[[6],[[6],[[7],[3,'curCard']],[3,'cardTagsArr']],[3,'length']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,2]],[[6],[[7],[3,'curCard']],[3,'discountTag']]])
Z([3,'card-right'])
Z([[6],[[7],[3,'curCard']],[3,'salePrice']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isConfirmDialog']]],[[2,'!=='],[[7],[3,'uiPosition']],[1,'orderUnpaid']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'uiPosition']],[1,'orderUnpaid']],[[2,'!'],[[7],[3,'isConfirmDialog']]]])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_6=true;
var x=['./mobikeDynamic/components/common/package-element/index.wxml','marketing_tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_6_1()
var xGD=e_[x[0]].i
_ai(xGD,x[1],e_,x[0],1,1)
var oHD=_n('view')
_rz(z,oHD,'class',0,e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,1,e,s,gg)){fID.wxVkey=1
}
var oLD=_n('view')
_rz(z,oLD,'class',2,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,3,e,s,gg)){cMD.wxVkey=1
var oND=_n('view')
_rz(z,oND,'class',4,e,s,gg)
var aPD=_v()
_(oND,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_v()
_(oTD,oVD)
if(_oz(z,7,bSD,eRD,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
return oTD
}
aPD.wxXCkey=2
_2z(z,5,tQD,e,s,gg,aPD,'item','index','index')
var lOD=_v()
_(oND,lOD)
if(_oz(z,8,e,s,gg)){lOD.wxVkey=1
}
lOD.wxXCkey=1
_(cMD,oND)
}
var fWD=_n('view')
_rz(z,fWD,'class',9,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,10,e,s,gg)){cXD.wxVkey=1
var oZD=_n('view')
_rz(z,oZD,'class',11,e,s,gg)
var o2D=_v()
_(oZD,o2D)
var l3D=function(t5D,a4D,e6D,gg){
var o8D=_v()
_(e6D,o8D)
if(_oz(z,16,t5D,a4D,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
return e6D
}
o2D.wxXCkey=2
_2z(z,14,l3D,e,s,gg,o2D,'rule','idx','idx')
var c1D=_v()
_(oZD,c1D)
if(_oz(z,17,e,s,gg)){c1D.wxVkey=1
}
c1D.wxXCkey=1
_(cXD,oZD)
}
var hYD=_v()
_(fWD,hYD)
if(_oz(z,18,e,s,gg)){hYD.wxVkey=1
var x9D=_n('view')
_rz(z,x9D,'class',19,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,20,e,s,gg)){o0D.wxVkey=1
var cBE=_v()
_(o0D,cBE)
var hCE=_oz(z,22,e,s,gg)
var oDE=_gd(x[0],hCE,e_,d_)
if(oDE){
var cEE=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
cBE.wxXCkey=3
oDE(cEE,cEE,cBE,gg)
gg.f=cur_globalf
}
else _w(hCE,x[0],1,1921)
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,23,e,s,gg)){fAE.wxVkey=1
var oFE=_v()
_(fAE,oFE)
var lGE=_oz(z,25,e,s,gg)
var aHE=_gd(x[0],lGE,e_,d_)
if(aHE){
var tIE=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oFE.wxXCkey=3
aHE(tIE,tIE,oFE,gg)
gg.f=cur_globalf
}
else _w(lGE,x[0],1,2072)
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(hYD,x9D)
}
else if(_oz(z,26,e,s,gg)){hYD.wxVkey=2
}
else if(_oz(z,27,e,s,gg)){hYD.wxVkey=3
}
cXD.wxXCkey=1
hYD.wxXCkey=1
_(oLD,fWD)
cMD.wxXCkey=1
_(oHD,oLD)
var eJE=_n('view')
_rz(z,eJE,'class',28,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,29,e,s,gg)){bKE.wxVkey=1
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,30,e,s,gg)){oLE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
_(oHD,eJE)
var cJD=_v()
_(oHD,cJD)
if(_oz(z,31,e,s,gg)){cJD.wxVkey=1
}
var hKD=_v()
_(oHD,hKD)
if(_oz(z,32,e,s,gg)){hKD.wxVkey=1
}
fID.wxXCkey=1
cJD.wxXCkey=1
hKD.wxXCkey=1
_(r,oHD)
xGD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/components/common/package-element/index.wxml'] = [$gwx37_XC_6, './mobikeDynamic/components/common/package-element/index.wxml'];else __wxAppCode__['mobikeDynamic/components/common/package-element/index.wxml'] = $gwx37_XC_6( './mobikeDynamic/components/common/package-element/index.wxml' );
	;__wxRoute = "mobikeDynamic/components/common/package-element/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/components/common/package-element/index.js";define("mobikeDynamic/components/common/package-element/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp,n=require("../../../utils/main");require("../../../app"),t=a(),(0,n.MComponent)({options:{multipleSlots:!0},data:{curCard:{},isAlipay:!1,isAndroid:null==t||null===(e=t.globalData)||void 0===e?void 0:e.isAndroid,isRecommend:!1,radioImgList:["https://p0.meituan.net/travelcube/259a1d6f26c9426df4c1c44d4b3c162b532.png","https://p1.meituan.net/travelcube/a3f92bc101966098ee2ca28711f5f31b515.png"]},properties:{card:{type:Object,value:{},observer:function(e){if(e){var t=this.cardInfoHandle((0,n.deepClone)(e||{}),this.properties.index);this.setData({curCard:t})}}},index:{type:Number,value:0},cardSelected:{type:Boolean,value:!1},couponTimeCountDown:{type:Object,value:{}},noSkin:{type:Boolean,value:!1},isConfirmDialog:{type:Boolean,value:!1},uiPosition:{type:String,value:"cardSale",observer:function(e){this.setData({isRecommend:"cardSale"!==e})}}},attached:function(){},methods:{packageTap:(0,n.throttle)((function(e){var t=(e.currentTarget.dataset||{}).type,a=void 0===t?"left":t;this.triggerEvent("packageTap",{card:this.properties.card,index:this.properties.index,type:a})}),1e3),cardInfoHandle:function(e,t){var a,i,o,r,c,g,l,s;return null!==(a=e.marketingTag1)&&void 0!==a&&a.startBgColor&&null!==(i=e.marketingTag1)&&void 0!==i&&i.endBgColor&&(e.marketingTag1.bgColor="linear-gradient(90deg, ".concat(e.marketingTag1.startBgColor," 0%, ").concat(e.marketingTag1.endBgColor," 100%);")),null!==(o=e.marketingTag1)&&void 0!==o&&o.content&&"string"==typeof e.marketingTag1.content&&(e.marketingTag1.content=(0,n.richTextParser)(e.marketingTag1.content.replace(/'/g,'"'))||""),null!==(r=e.marketingTag2)&&void 0!==r&&r.startBgColor&&null!==(c=e.marketingTag2)&&void 0!==c&&c.endBgColor&&(e.marketingTag2.bgColor="linear-gradient(90deg, ".concat(e.marketingTag2.startBgColor," 0%, ").concat(e.marketingTag2.endBgColor," 100%);")),null!==(g=e.marketingTag2)&&void 0!==g&&g.content&&"string"==typeof e.marketingTag2.content&&(e.marketingTag2.content=(0,n.richTextParser)(e.marketingTag2.content.replace(/'/g,'"'))||""),e.cardTitle&&"string"==typeof e.cardTitle&&(l=this.properties.isConfirmDialog?e.cardTitle:'<div style="text-overflow:ellipsis; overflow: hidden; white-space: nowrap;">'+e.cardTitle+"</div>",e.richTitle=(0,n.richTextParser)(l.replace(/'/g,'"'))||""),e.commonRules&&(e.commonRichRules=[],e.commonRules.forEach((function(t,a){var i=e.commonRules.length>1&&a===e.commonRules.length-1?'<div style="text-overflow:ellipsis; overflow: hidden; white-space: nowrap;">'+t+"</div>":t;e.commonRichRules[a]=i&&"string"==typeof i&&(0,n.richTextParser)(i.replace(/'/g,'"'))||""}))),null!=e&&e.discountTag&&"string"==typeof e.discountTag&&(e.discountTag=(0,n.richTextParser)(e.discountTag.replace(/'/g,'"'))||""),t>0&&(e.leftTopTag=e.mainTag||e.misTag||""),s=[],e.activityPresentTag&&s.push({type:"present",content:e.activityPresentTag}),e.isAutoRenew&&s.push({type:"autorenew",content:"随时取消"}),e.amortizationTag&&s.push({type:"amortization",content:e.amortizationTag}),e.mainTag&&e.misTag&&s.push({type:"mis",content:e.misTag}),e.discountTag&&s.push({type:"discount",content:e.discountTag}),1===e.recommendType&&e.couponExpireTime&&s.push({type:"countdown",content:""}),e.cardTagsArr=s.slice(0,2),e}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/components/common/package-element/index.js'});require("mobikeDynamic/components/common/package-element/index.js");