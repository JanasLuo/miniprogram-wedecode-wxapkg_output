$gwx14_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_22 || [];
function gz$gwx14_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-content-wrapper'])
Z([[7],[3,'projectInfo']])
Z([3,'box-card first-box-margin'])
Z([[7],[3,'joinTxt']])
Z(z[1])
Z([[7],[3,'showInfo']])
Z([[7],[3,'ticketInfo']])
Z([3,'handleBuyNumberChange'])
Z([3,'handleJoinTxtChange'])
Z([3,'join-ticket-number'])
Z([[2,'&&'],[[7],[3,'projectInfo']],[[6],[[7],[3,'projectInfo']],[3,'saleType']]])
Z(z[5])
Z(z[6])
Z([[7],[3,'buyAmount']])
Z([[2,'&&'],[[7],[3,'discountList']],[[6],[[7],[3,'discountList']],[3,'length']]])
Z([3,'line'])
Z([[7],[3,'discountList']])
Z([3,'contentTxt'])
Z([3,'discount-item-wrapper'])
Z([3,'discount-label'])
Z([a,[[6],[[7],[3,'item']],[3,'labelTxt']]])
Z([a,[[6],[[7],[3,'item']],[3,'contentTxt']]])
Z([3,'box-card min-box-padding'])
Z([[7],[3,'discountMoney']])
Z([3,'flex-between item-wrapper'])
Z([3,'label'])
Z([3,'折扣'])
Z([3,'label-value discount'])
Z([a,[3,'-'],[[7],[3,'discountMoney']],[3,'元']])
Z([3,'updatePayAmount'])
Z([3,'price-cell-list'])
Z([3,'price-cell-item-wrapper'])
Z([[7],[3,'priceCellPayload']])
Z([[7],[3,'selectedFetchTicketWay']])
Z([3,'real-name-list'])
Z([[7],[3,'isGameProject']])
Z([[7],[3,'realNameQueryParams']])
Z([[7],[3,'buyTicketNumber']])
Z(z[22])
Z(z[24])
Z([3,'input-label'])
Z([3,'购票人'])
Z([3,'onInput'])
Z(z[42])
Z([3,'show-input'])
Z([3,'recipientName'])
Z([3,'请填写购票人'])
Z([[7],[3,'recipientName']])
Z(z[24])
Z(z[40])
Z([3,'手机号'])
Z(z[42])
Z(z[42])
Z(z[44])
Z([3,'userPhone'])
Z([3,'请填写购票人手机号'])
Z([[7],[3,'userPhone']])
Z([3,'empty-view'])
Z([3,'buy-confirm-wrapper'])
Z([3,'scale-overflow-wrapper'])
Z([3,'price-wrapper'])
Z(z[25])
Z([3,'总计:'])
Z([3,'current-price-sym'])
Z([3,'¥'])
Z([3,'current-price'])
Z([a,[[7],[3,'payAmount']]])
Z([[7],[3,'totalOriginalTicketPrice']])
Z([3,'prev-price'])
Z([a,[3,'¥ '],[[7],[3,'totalOriginalTicketPrice']]])
Z([3,'submitOrder'])
Z([3,'buy-btn'])
Z([3,'立即支付'])
Z([3,'show-yoda-component'])
Z([[2,'&&'],[[7],[3,'showCrowdedModal']],[[7],[3,'limitObject']]])
Z([[6],[[7],[3,'limitObject']],[3,'limitBackGroundImage']])
Z([3,'closeLimit'])
Z([[6],[[7],[3,'limitObject']],[3,'limitText']])
Z([[6],[[7],[3,'imitObject']],[3,'limitInterval']])
Z([[7],[3,'isShowCrowdedToast']])
Z([[6],[[7],[3,'limitObject']],[3,'hasLimitLayout']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_22=true;
var x=['./pages/showsubs/buy/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_22_1()
var o2Y=e_[x[0]].j
var a4Y=_n('view')
_rz(z,a4Y,'class',0,e,s,gg)
var t5Y=_v()
_(a4Y,t5Y)
if(_oz(z,1,e,s,gg)){t5Y.wxVkey=1
var e6Y=_n('view')
_rz(z,e6Y,'class',2,e,s,gg)
var b7Y=_mz(z,'buy-info',['joinTxt',3,'projectInfo',1,'showInfo',2,'ticketInfo',3],[],e,s,gg)
_(e6Y,b7Y)
_(t5Y,e6Y)
}
var o8Y=_mz(z,'join-ticket-number',['bind:input',7,'bind:join-txt-change',1,'id',2,'saleType',3,'showInfo',4,'ticketInfo',5,'value',6],[],e,s,gg)
var x9Y=_v()
_(o8Y,x9Y)
if(_oz(z,14,e,s,gg)){x9Y.wxVkey=1
var o0Y=_n('view')
var fAZ=_n('view')
_rz(z,fAZ,'class',15,e,s,gg)
_(o0Y,fAZ)
var cBZ=_v()
_(o0Y,cBZ)
var hCZ=function(cEZ,oDZ,oFZ,gg){
var aHZ=_n('view')
_rz(z,aHZ,'class',18,cEZ,oDZ,gg)
var tIZ=_n('view')
_rz(z,tIZ,'class',19,cEZ,oDZ,gg)
var eJZ=_oz(z,20,cEZ,oDZ,gg)
_(tIZ,eJZ)
_(aHZ,tIZ)
var bKZ=_n('view')
var oLZ=_oz(z,21,cEZ,oDZ,gg)
_(bKZ,oLZ)
_(aHZ,bKZ)
_(oFZ,aHZ)
return oFZ
}
cBZ.wxXCkey=2
_2z(z,16,hCZ,e,s,gg,cBZ,'item','index','contentTxt')
_(x9Y,o0Y)
}
x9Y.wxXCkey=1
_(a4Y,o8Y)
var xMZ=_n('view')
_rz(z,xMZ,'class',22,e,s,gg)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,23,e,s,gg)){oNZ.wxVkey=1
var fOZ=_n('view')
_rz(z,fOZ,'class',24,e,s,gg)
var cPZ=_n('view')
_rz(z,cPZ,'class',25,e,s,gg)
var hQZ=_oz(z,26,e,s,gg)
_(cPZ,hQZ)
_(fOZ,cPZ)
var oRZ=_n('view')
_rz(z,oRZ,'class',27,e,s,gg)
var cSZ=_oz(z,28,e,s,gg)
_(oRZ,cSZ)
_(fOZ,oRZ)
_(oNZ,fOZ)
}
var oTZ=_mz(z,'price-cell-list',['bindupdatePayAmount',29,'id',1,'priceCellItemWrapper',2,'priceCellPayload',3],[],e,s,gg)
_(xMZ,oTZ)
oNZ.wxXCkey=1
_(a4Y,xMZ)
var lUZ=_mz(z,'real-name-list',['fetchTicketType',33,'id',1,'isGameProject',2,'realNameQueryParams',3,'ticketNumber',4],[],e,s,gg)
_(a4Y,lUZ)
var aVZ=_n('view')
_rz(z,aVZ,'class',38,e,s,gg)
var tWZ=_n('view')
_rz(z,tWZ,'class',39,e,s,gg)
var eXZ=_n('view')
_rz(z,eXZ,'class',40,e,s,gg)
var bYZ=_oz(z,41,e,s,gg)
_(eXZ,bYZ)
_(tWZ,eXZ)
var oZZ=_mz(z,'input',['bindblur',42,'bindinput',1,'class',2,'data-key',3,'placeholder',4,'value',5],[],e,s,gg)
_(tWZ,oZZ)
_(aVZ,tWZ)
var x1Z=_n('view')
_rz(z,x1Z,'class',48,e,s,gg)
var o2Z=_n('view')
_rz(z,o2Z,'class',49,e,s,gg)
var f3Z=_oz(z,50,e,s,gg)
_(o2Z,f3Z)
_(x1Z,o2Z)
var c4Z=_mz(z,'input',['bindblur',51,'bindinput',1,'class',2,'data-key',3,'placeholder',4,'value',5],[],e,s,gg)
_(x1Z,c4Z)
_(aVZ,x1Z)
_(a4Y,aVZ)
var h5Z=_n('view')
_rz(z,h5Z,'class',57,e,s,gg)
_(a4Y,h5Z)
var o6Z=_n('view')
_rz(z,o6Z,'class',58,e,s,gg)
var c7Z=_n('view')
_rz(z,c7Z,'class',59,e,s,gg)
var o8Z=_n('view')
_rz(z,o8Z,'class',60,e,s,gg)
var a0Z=_n('text')
_rz(z,a0Z,'class',61,e,s,gg)
var tA1=_oz(z,62,e,s,gg)
_(a0Z,tA1)
_(o8Z,a0Z)
var eB1=_n('text')
_rz(z,eB1,'class',63,e,s,gg)
var bC1=_oz(z,64,e,s,gg)
_(eB1,bC1)
_(o8Z,eB1)
var oD1=_n('text')
_rz(z,oD1,'class',65,e,s,gg)
var xE1=_oz(z,66,e,s,gg)
_(oD1,xE1)
_(o8Z,oD1)
var l9Z=_v()
_(o8Z,l9Z)
if(_oz(z,67,e,s,gg)){l9Z.wxVkey=1
var oF1=_n('text')
_rz(z,oF1,'class',68,e,s,gg)
var fG1=_oz(z,69,e,s,gg)
_(oF1,fG1)
_(l9Z,oF1)
}
l9Z.wxXCkey=1
_(c7Z,o8Z)
_(o6Z,c7Z)
var cH1=_mz(z,'view',['bindtap',70,'class',1],[],e,s,gg)
var hI1=_oz(z,72,e,s,gg)
_(cH1,hI1)
_(o6Z,cH1)
_(a4Y,o6Z)
t5Y.wxXCkey=1
t5Y.wxXCkey=3
_(r,a4Y)
var oJ1=_n('show-yoda')
_rz(z,oJ1,'id',73,e,s,gg)
_(r,oJ1)
var l3Y=_v()
_(r,l3Y)
if(_oz(z,74,e,s,gg)){l3Y.wxVkey=1
var cK1=_mz(z,'crowded-toast',['bgUrl',75,'bind:close',1,'content',2,'count',3,'show',4,'type',5],[],e,s,gg)
_(l3Y,cK1)
}
_ic(x[1],e_,x[0],e,s,r,gg);
l3Y.wxXCkey=1
l3Y.wxXCkey=3
o2Y.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/buy/index.wxml'] = [$gwx14_XC_22, './pages/showsubs/buy/index.wxml'];else __wxAppCode__['pages/showsubs/buy/index.wxml'] = $gwx14_XC_22( './pages/showsubs/buy/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/buy/index.wxss'] = setCssToHead([".",[1],"box-card{background:#fff;border-radius:",[0,12],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(0,0,0,.05);margin:",[0,20],";padding:",[0,30],"}\n.",[1],"box-card.",[1],"min-box-padding{padding:",[0,16]," ",[0,30],"}\n.",[1],"box-card.",[1],"first-box-margin{margin:",[0,34]," ",[0,20]," ",[0,20],";padding:",[0,40]," ",[0,30],"}\n.",[1],"item-wrapper{height:",[0,80],"}\n.",[1],"flex-between{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"input-label{color:#333;font-size:",[0,28],";text-align:left}\n.",[1],"show-input{border:none;text-align:right}\n.",[1],"item-wrapper .",[1],"label{color:#333;font-family:PingFangSC-Regular;font-size:",[0,28],";text-align:left}\n.",[1],"item-wrapper .",[1],"label-value{color:#666;font-size:",[0,26],";text-align:right}\n.",[1],"item-wrapper .",[1],"label-value.",[1],"discount{color:#f44}\n.",[1],"buy-confirm-wrapper{-webkit-align-items:center;align-items:center;background:#fff;bottom:0;box-sizing:initial;display:-webkit-flex;display:flex;height:",[0,112],";-webkit-justify-content:space-between;justify-content:space-between;left:0;padding:0 ",[0,40],";position:fixed;right:0;z-index:2}\n.",[1],"buy-confirm-wrapper .",[1],"scale-overflow-wrapper{max-width:",[0,460],";overflow:hidden}\n.",[1],"buy-confirm-wrapper .",[1],"scale-overflow-wrapper .",[1],"price-wrapper{-webkit-align-items:baseline;align-items:baseline;display:-webkit-flex;display:flex;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left;transform-origin:left;width:100vw;word-break:keep-all}\n.",[1],"buy-confirm-wrapper .",[1],"scale-overflow-wrapper .",[1],"label{color:#111;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,44],";font-weight:700;line-height:",[0,44],";text-align:right}\n.",[1],"buy-confirm-wrapper .",[1],"scale-overflow-wrapper .",[1],"current-price{color:#f44;font-family:MaoYanHeiTi-H;font-size:",[0,80],";line-height:",[0,80],";margin-left:",[0,12],";text-align:left;text-shadow:0 ",[0,-4]," ",[0,48]," rgba(0,0,0,.06)}\n.",[1],"buy-confirm-wrapper .",[1],"scale-overflow-wrapper .",[1],"current-price-sym{color:#f44;font-size:",[0,56],";font-weight:700;line-height:",[0,56],";margin-left:",[0,12],"}\n.",[1],"buy-confirm-wrapper .",[1],"scale-overflow-wrapper .",[1],"prev-price{color:#999;font-family:PingFangSC-Regular;font-size:",[0,48],";line-height:",[0,48],";margin-left:",[0,20],";text-align:left;text-decoration:line-through}\n.",[1],"buy-confirm-wrapper .",[1],"buy-btn{-webkit-align-items:center;align-items:center;background-image:linear-gradient(90deg,#ff6e5d,#ff3232);border-radius:",[0,50],";color:#fff;display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:700;height:",[0,80],";-webkit-justify-content:center;justify-content:center;width:",[0,200],"}\n.",[1],"empty-view{box-sizing:initial;height:",[0,190],";padding-bottom:env(safe-area-inset-bottom);width:100%}\n.",[1],"iphoneX{padding-bottom:",[0,68],"}\n.",[1],"line{background:#e6e6e6;height:",[0,1],";margin:",[0,24]," 0}\n.",[1],"discount-item-wrapper{color:#666;font-size:",[0,24],";min-height:",[0,34],";text-align:left}\n.",[1],"discount-item-wrapper,.",[1],"discount-item-wrapper .",[1],"discount-label{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"discount-item-wrapper .",[1],"discount-label{border:",[0,1]," solid #f44;border-radius:",[0,8],";color:#f44;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;margin-right:",[0,14],";padding:",[0,2]," ",[0,8],";text-align:center}\n.",[1],"price-cell-item-wrapper{border-bottom:none!important;color:#333!important;padding-right:0!important}\n",],undefined,{path:"./pages/showsubs/buy/index.wxss"});
}