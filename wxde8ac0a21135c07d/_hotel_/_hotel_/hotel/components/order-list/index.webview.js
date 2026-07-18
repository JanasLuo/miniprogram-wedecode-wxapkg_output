$gwx35_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_38 || [];
function gz$gwx35_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-container '],[[7],[3,'className']]])
Z([a,[3,'padding-top: '],[[2,'?:'],[[7],[3,'isBaidu']],[[2,'?:'],[[7],[3,'className']],[1,0],[1,140]],[[2,'?:'],[[2,'&&'],[[7],[3,'paddingTop']],[[6],[[7],[3,'paddingTop']],[3,'height']]],[[6],[[7],[3,'paddingTop']],[3,'height']],[[2,'?:'],[[7],[3,'className']],[1,0],[1,40]]]],[3,'rpx']])
Z([[7],[3,'showFocusWX']])
Z([3,'ORDER_LIST'])
Z([3,'2'])
Z([[2,'!=='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
Z([3,'moreOrders'])
Z([3,'scroll-view'])
Z([3,'200'])
Z([[7],[3,'scrollTop']])
Z([1,true])
Z([a,[3,'height:'],[[7],[3,'scrollHeight']],[3,'px']])
Z([[7],[3,'adDataArray']])
Z([3,'clickAd'])
Z([3,'reportMV'])
Z([[7],[3,'isShowAdvert']])
Z([3,'index'])
Z([[7],[3,'orderList']])
Z([3,'item'])
Z([3,'gotoOrder'])
Z([3,'order-item'])
Z([[6],[[7],[3,'item']],[3,'bizType']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'stringOrderId']])
Z([3,''])
Z([3,'order-item-img'])
Z([[6],[[7],[3,'item']],[3,'dealpic']])
Z([3,'order-item-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'order-item-status'])
Z([a,[[6],[[7],[3,'item']],[3,'showstatus']]])
Z([[2,'&&'],[[7],[3,'hasLoad']],[[2,'==='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]]])
Z([3,'loading-holder'])
Z([3,'holder'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/2ff587c4f636a7c054fc7e344279b44a22950.png@471w_378h_80q'])
Z([3,'loading-desc'])
Z([3,'inner'])
Z([3,'暂无订单'])
Z([3,'actions'])
Z([3,'gotoList'])
Z([3,'button'])
Z([3,'去下单'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_38=true;
var x=['./hotel/components/order-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_38_1()
var x9CB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var o0CB=_v()
_(x9CB,o0CB)
if(_oz(z,2,e,s,gg)){o0CB.wxVkey=1
var cBDB=_mz(z,'focus-wx',['pageSource',3,'type',1],[],e,s,gg)
_(o0CB,cBDB)
}
var hCDB=_n('view')
var oDDB=_v()
_(hCDB,oDDB)
if(_oz(z,5,e,s,gg)){oDDB.wxVkey=1
var cEDB=_mz(z,'scroll-view',['bindscrolltolower',6,'class',1,'lowerThreshold',2,'scrollTop',3,'scrollY',4,'style',5],[],e,s,gg)
var oFDB=_mz(z,'order-list-advert',['adDataArray',12,'bind:clickAd',1,'bind:reportMV',2,'isShowAdvert',3],[],e,s,gg)
_(cEDB,oFDB)
var lGDB=_v()
_(cEDB,lGDB)
var aHDB=function(eJDB,tIDB,bKDB,gg){
var xMDB=_mz(z,'view',['bindtap',19,'class',1,'data-biztype',2,'data-detail',3,'data-orderid',4],[],eJDB,tIDB,gg)
var oNDB=_mz(z,'image',['alt',24,'class',1,'src',2],[],eJDB,tIDB,gg)
_(xMDB,oNDB)
var fODB=_n('text')
_rz(z,fODB,'class',27,eJDB,tIDB,gg)
var cPDB=_oz(z,28,eJDB,tIDB,gg)
_(fODB,cPDB)
_(xMDB,fODB)
var hQDB=_n('text')
_rz(z,hQDB,'class',29,eJDB,tIDB,gg)
var oRDB=_oz(z,30,eJDB,tIDB,gg)
_(hQDB,oRDB)
_(xMDB,hQDB)
_(bKDB,xMDB)
return bKDB
}
lGDB.wxXCkey=4
_2z(z,17,aHDB,e,s,gg,lGDB,'item','index','item')
_(oDDB,cEDB)
}
oDDB.wxXCkey=1
oDDB.wxXCkey=3
_(x9CB,hCDB)
var fADB=_v()
_(x9CB,fADB)
if(_oz(z,31,e,s,gg)){fADB.wxVkey=1
var cSDB=_n('view')
var oTDB=_n('view')
_rz(z,oTDB,'class',32,e,s,gg)
var lUDB=_mz(z,'image',['class',33,'mode',1,'src',2],[],e,s,gg)
_(oTDB,lUDB)
var aVDB=_n('view')
_rz(z,aVDB,'class',36,e,s,gg)
var tWDB=_n('view')
_rz(z,tWDB,'class',37,e,s,gg)
var eXDB=_oz(z,38,e,s,gg)
_(tWDB,eXDB)
_(aVDB,tWDB)
_(oTDB,aVDB)
var bYDB=_n('view')
_rz(z,bYDB,'class',39,e,s,gg)
var oZDB=_mz(z,'button',['bindtap',40,'class',1],[],e,s,gg)
var x1DB=_oz(z,42,e,s,gg)
_(oZDB,x1DB)
_(bYDB,oZDB)
_(oTDB,bYDB)
_(cSDB,oTDB)
_(fADB,cSDB)
}
o0CB.wxXCkey=1
o0CB.wxXCkey=3
fADB.wxXCkey=1
fADB.wxXCkey=3
_(r,x9CB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/order-list/index.wxml'] = [$gwx35_XC_38, './hotel/components/order-list/index.wxml'];else __wxAppCode__['hotel/components/order-list/index.wxml'] = $gwx35_XC_38( './hotel/components/order-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/components/order-list/index.wxss'] = setCssToHead([".",[1],"loading-holder{position:relative;top:",[0,180],"}\n.",[1],"loading-holder .",[1],"holder{display:block;height:",[0,280],";margin:0 auto ",[0,40],";width:",[0,320],"}\n.",[1],"loading-holder .",[1],"loading-desc{color:#222;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;text-align:center}\n.",[1],"loading-holder .",[1],"loading-desc .",[1],"inner{display:inline-block;line-height:",[0,40],";position:relative}\n.",[1],"loading-holder .",[1],"loading-desc .",[1],"loading{float:left;height:",[0,40],";margin-right:",[0,10],";width:",[0,40],"}\n.",[1],"loading-holder .",[1],"actions{margin:",[0,40]," 0;text-align:center}\n.",[1],"loading-holder .",[1],"actions .",[1],"button{background-image:linear-gradient(-90deg,#ff5452,#ff5762 99%);border:0;border-radius:",[0,31],";color:#fff;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,28],";font-size:",[0,26],";font-weight:400;height:",[0,62],";line-height:",[0,62],";margin:0;outline:0;padding:0;width:",[0,152],"}\n.",[1],"order-container{box-sizing:border-box;height:100%;padding-bottom:",[0,180],";padding-top:",[0,140],";position:relative}\n.",[1],"order-container.",[1],"pad0{padding-bottom:0;padding-top:0}\n.",[1],"order-item{align-items:center;border-bottom:",[0,2]," solid #e5e5e5;box-sizing:border-box;color:#999;display:flex;font-size:",[0,26],";justify-content:space-between;padding:",[0,40]," ",[0,24],";position:relative}\n.",[1],"order-item-img{border-radius:",[0,10],";height:",[0,76],";left:",[0,24],";position:absolute;top:",[0,40],";width:",[0,76],"}\n.",[1],"order-item-title{color:#000;font-size:",[0,32],";height:",[0,50],";line-height:",[0,50],";margin-left:",[0,96],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,425],"}\n.",[1],"order-item-status{color:#06c1ae;font-size:",[0,26],";text-align:center}\n.",[1],"user-feed{background-image:url(\x22https://p1.meituan.net/travelcube/8f58f728131d4c55dec0e92fef5be7f031144.png\x22);background-repeat:no-repeat;background-size:cover;bottom:",[0,168],";height:",[0,120],";position:fixed;right:",[0,16],";width:",[0,120],";z-index:11}\n",],undefined,{path:"./hotel/components/order-list/index.wxss"});
}