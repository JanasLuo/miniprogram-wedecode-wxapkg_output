$gwx83_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_24 || [];
function gz$gwx83_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'collect-modal'])
Z([3,'head-portrait'])
Z([3,'head-portrait-image'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'live']],[3,'author']],[3,'avatar']])
Z([3,'title'])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([3,'送你一张优惠券'])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([3,'领取成功'])
Z([a,[[2,'||'],[[7],[3,'errorMsg']],[1,'领取失败']]])
Z([3,'coupon-info'])
Z([[2,'||'],[[2,'==='],[[7],[3,'status']],[1,1]],[[2,'==='],[[7],[3,'status']],[1,2]]])
Z([a,[3,'coupon-info-status-icon status-icon-'],[[7],[3,'status']]])
Z([3,'coupon-info-price'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'couponData']],[3,'discountType']],[1,3]],[1,'coupon-info-price-text_discount'],[1,'coupon-info-price-text']])
Z([a,[[6],[[7],[3,'couponData']],[3,'couponDiscount']]])
Z([3,'coupon-info-price-limit'])
Z([a,[[7],[3,'limit']]])
Z([3,'coupon-info-shop'])
Z([3,'coupon-info-shop-name'])
Z([a,[[6],[[7],[3,'couponData']],[3,'couponLimit']]])
Z([3,'coupon-info-shop-time'])
Z([a,[[7],[3,'timeSlot']]])
Z(z[7])
Z([3,'collectCoupon'])
Z([3,'action-btn'])
Z([a,[3,'立即领取（'],[[7],[3,'time']],[3,'S）']])
Z([3,'close'])
Z(z[27])
Z([a,[3,'好的（'],z[28][2],z[28][3]])
Z(z[9])
Z([3,'tip'])
Z([3,'可在'])
Z([3,'tip-text'])
Z([3,'【填写订单-优惠券】'])
Z([3,'中查看并使用'])
Z(z[29])
Z([3,'close-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_24=true;
var x=['./pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_24_1()
var cFO=_n('view')
_rz(z,cFO,'class',0,e,s,gg)
var hGO=_n('view')
_rz(z,hGO,'class',1,e,s,gg)
var cIO=_n('view')
_rz(z,cIO,'class',2,e,s,gg)
var oJO=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(cIO,oJO)
_(hGO,cIO)
var lKO=_n('view')
_rz(z,lKO,'class',6,e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,7,e,s,gg)){aLO.wxVkey=1
var tMO=_n('text')
var eNO=_oz(z,8,e,s,gg)
_(tMO,eNO)
_(aLO,tMO)
}
else if(_oz(z,9,e,s,gg)){aLO.wxVkey=2
var bOO=_n('text')
var oPO=_oz(z,10,e,s,gg)
_(bOO,oPO)
_(aLO,bOO)
}
else{aLO.wxVkey=3
var xQO=_n('text')
var oRO=_oz(z,11,e,s,gg)
_(xQO,oRO)
_(aLO,xQO)
}
aLO.wxXCkey=1
_(hGO,lKO)
var fSO=_n('view')
_rz(z,fSO,'class',12,e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,13,e,s,gg)){cTO.wxVkey=1
var hUO=_n('view')
_rz(z,hUO,'class',14,e,s,gg)
_(cTO,hUO)
}
var oVO=_n('view')
_rz(z,oVO,'class',15,e,s,gg)
var cWO=_n('span')
_rz(z,cWO,'class',16,e,s,gg)
var oXO=_oz(z,17,e,s,gg)
_(cWO,oXO)
_(oVO,cWO)
var lYO=_n('text')
_rz(z,lYO,'class',18,e,s,gg)
var aZO=_oz(z,19,e,s,gg)
_(lYO,aZO)
_(oVO,lYO)
_(fSO,oVO)
var t1O=_n('view')
_rz(z,t1O,'class',20,e,s,gg)
var e2O=_n('text')
_rz(z,e2O,'class',21,e,s,gg)
var b3O=_oz(z,22,e,s,gg)
_(e2O,b3O)
_(t1O,e2O)
var o4O=_n('text')
_rz(z,o4O,'class',23,e,s,gg)
var x5O=_oz(z,24,e,s,gg)
_(o4O,x5O)
_(t1O,o4O)
_(fSO,t1O)
cTO.wxXCkey=1
_(hGO,fSO)
var o6O=_v()
_(hGO,o6O)
if(_oz(z,25,e,s,gg)){o6O.wxVkey=1
var f7O=_mz(z,'view',['bind:tap',26,'class',1],[],e,s,gg)
var c8O=_oz(z,28,e,s,gg)
_(f7O,c8O)
_(o6O,f7O)
}
else{o6O.wxVkey=2
var h9O=_mz(z,'view',['bind:tap',29,'class',1],[],e,s,gg)
var o0O=_oz(z,31,e,s,gg)
_(h9O,o0O)
_(o6O,h9O)
}
o6O.wxXCkey=1
var oHO=_v()
_(hGO,oHO)
if(_oz(z,32,e,s,gg)){oHO.wxVkey=1
var cAP=_n('view')
_rz(z,cAP,'class',33,e,s,gg)
var oBP=_oz(z,34,e,s,gg)
_(cAP,oBP)
var lCP=_n('text')
_rz(z,lCP,'class',35,e,s,gg)
var aDP=_oz(z,36,e,s,gg)
_(lCP,aDP)
_(cAP,lCP)
var tEP=_oz(z,37,e,s,gg)
_(cAP,tEP)
_(oHO,cAP)
}
var eFP=_mz(z,'view',['bind:tap',38,'class',1],[],e,s,gg)
_(hGO,eFP)
oHO.wxXCkey=1
_(cFO,hGO)
_(r,cFO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_24";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = [$gwx83_XC_24, './pages/jd_live/components/liveRoom/live/collectModal/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxml'] = $gwx83_XC_24( './pages/jd_live/components/liveRoom/live/collectModal/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/liveRoom/live/collectModal/index.wxss'] = setCssToHead([".",[1],"container{position:fixed;left:0;top:0;z-index:1001;width:100vw;height:100vh;background-color:rgba(0,0,0,.5)}\n.",[1],"collect-modal{top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,500],";height:auto;border-radius:",[0,20],"}\n.",[1],"collect-modal,.",[1],"head-portrait{position:absolute;left:50%;background-color:#fff}\n.",[1],"head-portrait{top:",[0,-54],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,108],";height:",[0,108],";border-radius:50%;overflow:hidden}\n.",[1],"head-portrait .",[1],"head-portrait-image{position:absolute;top:50%;left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,100],";height:",[0,100],";border-radius:50%}\n.",[1],"title{width:90%;margin:39.5px auto 0;text-align:center;line-height:18px;font-size:18px;color:#191919}\n.",[1],"coupon-info{position:relative;width:",[0,350],";height:",[0,230],";margin:",[0,48]," auto 0;background:url(https://img10.360buyimg.com/imagetools/jfs/t1/156178/9/7550/60028/600e7ec8E1fc146ae/7eff5ae439f40013.png) no-repeat 50%/cover;box-shadow:0 ",[0,12]," ",[0,32]," ",[0,-2]," rgba(0,0,0,.1)}\n.",[1],"coupon-info .",[1],"coupon-info-price{box-sizing:border-box;width:100%;height:",[0,142],";padding:",[0,24]," 0;text-align:center}\n.",[1],"coupon-info .",[1],"coupon-info-status-icon{position:absolute;top:0;right:0;width:",[0,90],";height:",[0,90],";background:url(-do-not-use-local-path-./pages/jd_live/components/liveRoom/live/collectModal/index.wxss\x261\x261248) 50%/cover no-repeat}\n.",[1],"coupon-info .",[1],"status-icon-1{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/151381/5/17020/13352/600fe84cE0f1ff17f/030a54b7a2d63b44.png)}\n.",[1],"coupon-info .",[1],"status-icon-2{background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/156949/17/7607/14143/600fe84cE21e8be1f/9bc82d32727aee88.png)}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text,.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text_discount{display:block;font-family:JDZH-Regular;line-height:",[0,56],";font-size:",[0,56],";color:#ff3a3a;margin-bottom:",[0,10],"}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text:before{display:inline-block;vertical-align:top;content:\x22￥\x22;font-family:JDZH-Regular;line-height:",[0,46],";font-size:",[0,28],";color:#ff3a3a}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text_discount:before{content:\x22\x22}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-text_discount:after{display:line-block;font-family:JDZH-Regular;line-height:",[0,56],";font-size:",[0,56],";color:#ff3a3a;content:\x22折\x22}\n.",[1],"coupon-info .",[1],"coupon-info-price .",[1],"coupon-info-price-limit{display:block;height:",[0,28],";line-height:",[0,28],";font-size:",[0,28],";color:rgba(255,58,58,.4)}\n.",[1],"coupon-info .",[1],"coupon-info-shop{box-sizing:border-box;width:100%;height:",[0,88],";padding:",[0,20]," 0;font-size:",[0,20],";text-align:center;color:#fff}\n.",[1],"coupon-info .",[1],"coupon-info-shop .",[1],"coupon-info-shop-name{display:block;margin-bottom:1px}\n.",[1],"action-btn{width:",[0,400],";height:",[0,76],";margin:",[0,36]," auto;background:linear-gradient(180deg,#ff6047,#f70024);border-radius:",[0,42],";box-shadow:0 ",[0,5]," ",[0,24]," 0 #faa79b;line-height:",[0,76],";font-size:",[0,26],";color:#fff}\n.",[1],"action-btn,.",[1],"tip{text-align:center}\n.",[1],"tip{margin:12px 0 18px;line-height:",[0,22],";font-size:",[0,22],";color:#b2b2b2}\n.",[1],"tip .",[1],"tip-text{margin:0 ",[0,10],";color:#ff3a3a}\n.",[1],"close-btn{position:absolute;left:50%;bottom:",[0,-108],";-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,60],";height:",[0,60],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/168271/8/3809/3769/600e7ec8E736ecb0f/7ed06b5b453ab922.png) 50%/cover no-repeat}\n",],undefined,{path:"./pages/jd_live/components/liveRoom/live/collectModal/index.wxss"});
}