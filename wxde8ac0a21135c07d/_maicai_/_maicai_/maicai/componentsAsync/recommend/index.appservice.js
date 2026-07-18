$gwx61_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_66 || [];
function gz$gwx61_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMvReport'])
Z([3,'rec-mv-component'])
Z([[6],[[7],[3,'bidMap']],[3,'mv']])
Z([[6],[[6],[[7],[3,'recommendFormatData']],[3,'itemList']],[3,'length']])
Z([a,[3,'recommend '],[[2,'?:'],[[7],[3,'isRedemption']],[1,'change-buy-recommend'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[7],[3,'isNYMJ']],[[7],[3,'isMJZ']]],[1,'nm-recommend'],[1,'']]])
Z([3,'recommend-header'])
Z([3,'recommend-title'])
Z([[2,'||'],[[7],[3,'isNYMJ']],[[7],[3,'isMJZ']]])
Z([[8],'wxParseData',[[6],[[6],[[7],[3,'recommendFormatData']],[3,'title']],[3,'text']]])
Z([3,'wxParse'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'recommendFormatData']],[3,'titleImage']],[[6],[[6],[[7],[3,'recommendFormatData']],[3,'titleImage']],[3,'url']]],[[2,'!'],[[2,'||'],[[7],[3,'isNYMJ']],[[7],[3,'isMJZ']]]]])
Z([3,'recommend-title-image'])
Z([3,'heightFix'])
Z([[6],[[6],[[7],[3,'recommendFormatData']],[3,'titleImage']],[3,'url']])
Z([[7],[3,'cardAddOnSubTitle']])
Z([[6],[[6],[[7],[3,'recommendFormatData']],[3,'moreClickText']],[3,'text']])
Z([3,'onMoreBtnMvReport'])
Z([[6],[[7],[3,'bidMap']],[3,'moreBtnMv']])
Z([3,'clickMore'])
Z([3,'more'])
Z([[7],[3,'isRedemption']])
Z([3,'more-arrow'])
Z([3,'aspectFit'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/add_cart_recommend_more_red_arrow.3598bc.png'])
Z([[9],[[8],'width',[1,'24rpx']],[[8],'height',[1,'24rpx']]])
Z(z[7])
Z(z[21])
Z(z[22])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/add_cart_recommend_more_gray_arrow.bf7d78.png'])
Z(z[24])
Z(z[21])
Z(z[22])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/add_cart_recommend_more_arrow.5904a0.png'])
Z(z[24])
Z([[6],[[7],[3,'recommendFormatData']],[3,'itemList']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'recommendFormatData']],[3,'itemList']],[[6],[[6],[[7],[3,'recommendFormatData']],[3,'itemList']],[3,'length']]],[[2,'<'],[[7],[3,'index']],[1,3]]])
Z([[9],[[8],'bid',[1,'b_chaoshi_dt45p6e2_mc']],[[8],'val',[[6],[[7],[3,'addBtnMcParams']],[[7],[3,'index']]]]])
Z([3,'gotoDetail'])
Z([3,'onSkuMvReport'])
Z([[7],[3,'cardType']])
Z([3,'sku-item'])
Z([[7],[3,'index']])
Z([[9],[[8],'width',[1,'150rpx']],[[8],'height',[1,'150rpx']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'bidMap']],[3,'skuMv']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_66=true;
var x=['./maicai/componentsAsync/recommend/index.wxml','../../lib/wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_66_1()
var o45=e_[x[0]].i
_ai(o45,x[1],e_,x[0],1,48)
var f55=_mz(z,'mv-component',['bind:mvReport',0,'customerStyle',1,'mvBid',1],[],e,s,gg)
var c65=_v()
_(f55,c65)
if(_oz(z,3,e,s,gg)){c65.wxVkey=1
var h75=_n('view')
_rz(z,h75,'class',4,e,s,gg)
var o85=_n('view')
_rz(z,o85,'class',5,e,s,gg)
var o05=_n('view')
_rz(z,o05,'class',6,e,s,gg)
var lA6=_v()
_(o05,lA6)
if(_oz(z,7,e,s,gg)){lA6.wxVkey=1
var eD6=_v()
_(lA6,eD6)
var bE6=_oz(z,9,e,s,gg)
var oF6=_gd(x[0],bE6,e_,d_)
if(oF6){
var xG6=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
eD6.wxXCkey=3
oF6(xG6,xG6,eD6,gg)
gg.f=cur_globalf
}
else _w(bE6,x[0],1,497)
}
var aB6=_v()
_(o05,aB6)
if(_oz(z,10,e,s,gg)){aB6.wxVkey=1
var oH6=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(aB6,oH6)
}
var tC6=_v()
_(o05,tC6)
if(_oz(z,14,e,s,gg)){tC6.wxVkey=1
}
lA6.wxXCkey=1
aB6.wxXCkey=1
aB6.wxXCkey=3
tC6.wxXCkey=1
_(o85,o05)
var c95=_v()
_(o85,c95)
if(_oz(z,15,e,s,gg)){c95.wxVkey=1
var fI6=_mz(z,'mv-component',['bind:mvReport',16,'mvBid',1],[],e,s,gg)
var cJ6=_mz(z,'view',['bind:tap',18,'class',1],[],e,s,gg)
var hK6=_v()
_(cJ6,hK6)
if(_oz(z,20,e,s,gg)){hK6.wxVkey=1
var oL6=_mz(z,'bitc-image',['class',21,'mode',1,'src',2,'webpConf',3],[],e,s,gg)
_(hK6,oL6)
}
else if(_oz(z,25,e,s,gg)){hK6.wxVkey=2
var cM6=_mz(z,'bitc-image',['class',26,'mode',1,'src',2,'webpConf',3],[],e,s,gg)
_(hK6,cM6)
}
else{hK6.wxVkey=3
var oN6=_mz(z,'bitc-image',['class',30,'mode',1,'src',2,'webpConf',3],[],e,s,gg)
_(hK6,oN6)
}
hK6.wxXCkey=1
hK6.wxXCkey=3
hK6.wxXCkey=3
hK6.wxXCkey=3
_(fI6,cJ6)
_(c95,fI6)
}
c95.wxXCkey=1
c95.wxXCkey=3
_(h75,o85)
var lO6=_v()
_(h75,lO6)
var aP6=function(eR6,tQ6,bS6,gg){
var xU6=_v()
_(bS6,xU6)
if(_oz(z,36,eR6,tQ6,gg)){xU6.wxVkey=1
var oV6=_mz(z,'recommend-card',['addBtnLxData',37,'bind:goDetail',1,'bind:onMvReport',2,'cardType',3,'externalClass',4,'index',5,'size',6,'sku',7,'skuMvBid',8],[],eR6,tQ6,gg)
_(xU6,oV6)
}
xU6.wxXCkey=1
xU6.wxXCkey=3
return bS6
}
lO6.wxXCkey=4
_2z(z,34,aP6,e,s,gg,lO6,'item','index','index')
_(c65,h75)
}
c65.wxXCkey=1
c65.wxXCkey=3
_(r,f55)
o45.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/componentsAsync/recommend/index.wxml'] = [$gwx61_XC_66, './maicai/componentsAsync/recommend/index.wxml'];else __wxAppCode__['maicai/componentsAsync/recommend/index.wxml'] = $gwx61_XC_66( './maicai/componentsAsync/recommend/index.wxml' );
	;__wxRoute = "maicai/componentsAsync/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/componentsAsync/recommend/index.js";define("maicai/componentsAsync/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default)(require("../../behaviors/recommendBehavior.js"));require("../../utils/component.js")({properties:{fcategory_id:{type:Number},fcategory_name:{type:String},scategory_id:{type:Number},scategory_name:{type:String}},behaviors:[e.default],data:{bidMap:{mv:"b_chaoshi_gqt5h7te_mv",skuMv:"b_chaoshi_rsr6igmc_mv",skuMc:"b_chaoshi_rsr6igmc_mc",moreBtnMv:"b_chaoshi_svw287mz_mv",moreBtnMc:"b_chaoshi_svw287mz_mc"},cardType:"mid"},methods:{genLxData:function(e){var i,o,t,r,a,n,d,l=void 0===e?{}:e,s=l.sku,_=void 0===s?{}:s,u=l.index,m=void 0===u?"":u,c=this.data,v=c.recommendData,g=c.fcategory_id,y=c.fcategory_name,p=c.scategory_id,h=c.scategory_name,b=c.originSku,f=void 0===b?{}:b,k=v.multiSkuPromotionType,x=void 0===k?"":k,S=(null==_||null===(i=_.buttonList)||void 0===i?void 0:i.length)&&(null==_||null===(o=_.buttonList[0])||void 0===o?void 0:o.status);return{fcategory_id:g||"",fcategory_name:y||"",index_id:m,module_type:x||"",module_name:v.titlePromotionName||"",origin_index_id:f.index,origin_price:(null==f||null===(t=f.originPrice)||void 0===t?void 0:t.text)||"",origin_sku_id:(null==f?void 0:f.skuId)||"",promotion_list:_.promotionList||"",related_reason_id:(null===(r=_.relateReasonVO)||void 0===r?void 0:r.relateReasonType)||"",related_reason_title:(null===(a=_.relateReasonVO)||void 0===a||null===(n=a.relateReason)||void 0===n?void 0:n.text)||"",sale_price:(null===(d=_.sellPrice)||void 0===d?void 0:d.text)||"",sale_type:{1:"onSale",2:"preSell",3:"soldOut",4:"soldOutRemind",6:"findSimilar"}[S]||"",scategory_id:p||"",scategory_name:h||"",sku_id:_.skuId||"",tcategory_id:"",tcategory_name:"",trace:""}}}});
},{isPage:false,isComponent:true,currentFile:'maicai/componentsAsync/recommend/index.js'});require("maicai/componentsAsync/recommend/index.js");