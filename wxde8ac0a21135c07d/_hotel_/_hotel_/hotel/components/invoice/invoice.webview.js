$gwx35_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_28 || [];
function gz$gwx35_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reportInvoiceMV'])
Z([[7],[3,'margin']])
Z([[7],[3,'show']])
Z([3,'handleTouch'])
Z([3,'catchMove'])
Z([a,[3,'invoice-wrap '],[[2,'?:'],[[2,'==='],[[7],[3,'entry']],[1,'buy']],[1,'invoice-wrap_buy'],[1,'']]])
Z([a,[3,'invoice-item '],[[2,'?:'],[[2,'==='],[[7],[3,'entry']],[1,'order']],[1,'invoice-item_order'],[1,'']]])
Z([3,'invoice-left'])
Z([a,[3,'invoice-left-title '],[[2,'?:'],[[2,'==='],[[7],[3,'entry']],[1,'buy']],[1,'invoice-left-title_buy'],[1,'']]])
Z([3,'发票'])
Z([[2,'==='],[[7],[3,'entry']],[1,'order']])
Z([3,'报销'])
Z([3,'invoice-right'])
Z([3,'invoice-right-desc'])
Z([3,'invoice-right-content'])
Z([a,[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'entry']],[1,'buy']],[[2,'||'],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'invoiceIssueDesc']],[1,'不需要发票']],[[2,'||'],[[6],[[7],[3,'PlusInfo']],[3,'oprDrawer']],[[6],[[7],[3,'PlusInfo']],[3,'invoiceIssueDesc']]]],[3,' ']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'entry']],[1,'buy']],[[2,'||'],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'reservePrompt']],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'invoiceSupplement']]]])
Z([3,'invoice-right-remarks'])
Z([a,z[15][1],[[2,'||'],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'reservePrompt']],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'invoiceSupplement']]],z[15][1]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'invoiceTypeId']],[1,3]],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'supportReserveInvoice']]],[[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'poiPhoneList']]],[[6],[[7],[3,'PlusInfo']],[3,'canCreateInvoice']]],[[6],[[7],[3,'PlusInfo']],[3,'hasInvoice']]],[[7],[3,'showStoreServiceInvoiceBtn']]])
Z([3,'invoice-right-icon'])
Z(z[10])
Z([3,'order-desc'])
Z([[2,'||'],[[7],[3,'showStoreServiceInvoiceBtn']],[[6],[[7],[3,'PlusInfo']],[3,'canCreateInvoice']]])
Z([a,[[2,'||'],[[6],[[7],[3,'PlusInfo']],[3,'buttonText']],[1,'预约发票']]])
Z([[6],[[7],[3,'PlusInfo']],[3,'hasInvoice']])
Z([a,[[2,'||'],[[6],[[7],[3,'PlusInfo']],[3,'buttonText']],[1,'查看发票']]])
Z([[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'poiPhoneList']])
Z([a,[3,'phone '],[[2,'?:'],[[2,'==='],[[7],[3,'entry']],[1,'buy']],[1,''],[1,'blue-icon']]])
Z([a,[3,'arrow arrow-right '],z[28][2]])
Z([[7],[3,'phoneList']])
Z([3,'phonenum-wrap'])
Z([3,'index'])
Z([3,'item'])
Z(z[27])
Z(z[32])
Z([3,'callPhone'])
Z([3,'num-list'])
Z([[7],[3,'item']])
Z([3,'num'])
Z([a,[[7],[3,'item']]])
Z([3,'cancelCall'])
Z([a,[3,'num-list cancel-btn'],[[2,'?:'],[[7],[3,'iPhoneX']],[1,'-ipx'],[1,'']]])
Z([3,'取消'])
Z([[7],[3,'isShowInvoicePopup']])
Z([3,'invoice-popup'])
Z([3,'invoice-popup-title0'])
Z([3,' 开票方式 '])
Z(z[41])
Z([3,'invoice-popup-close'])
Z([3,'https://p0.meituan.net/travelcube/c8e9fe56d417bb03cc21f2ea20ff1f27356.png'])
Z([[7],[3,'showStoreServiceInvoiceBtn']])
Z([3,'roomCard-invoice-popup'])
Z([3,'roomCard-invoice-popup-title'])
Z([3,' 开票方式：房间内扫描店内服务二维码 '])
Z([3,'roomCard-invoice-popup-title-sub'])
Z([3,' 入住过程中扫码开票，避免等待，此处展示配置文案 '])
Z([3,'roomCard-invoice-popup-main'])
Z([3,'roomCard-invoice-popup-main-title'])
Z([3,'roomCard-invoice-popup-main-title-index'])
Z([3,'1.'])
Z([3,' 使用美团APP或微信扫描房间内二维码 '])
Z([3,'roomCard-invoice-popup-main-img'])
Z([3,'https://s3plus.meituan.net/v1/mss_1ada830d56584ddeae1b0899c231c552/source/INGEE_SOURCEFILE/3310511/ingeetemp/1663761986782/assets/2%403x.png'])
Z(z[58])
Z(z[59])
Z([3,'2.'])
Z([3,' 在店内服务页中点击选择“开发票”，进入开票页面 '])
Z(z[62])
Z([3,'https://s3plus.meituan.net/v1/mss_1ada830d56584ddeae1b0899c231c552/source/INGEE_SOURCEFILE/3310511/ingeetemp/1662602420029/assets/Group%403x.png'])
Z([3,'invoice-popup-title1'])
Z([3,' 提交后，查看【我的订单】，点击【申请或预约发票】 '])
Z(z[32])
Z(z[33])
Z([[6],[[6],[[7],[3,'PlusInfo']],[3,'InvoiceInfo']],[3,'invoiceNoteList']])
Z(z[32])
Z([3,'invoice-popup-title1-sub'])
Z([a,[3,' · '],z[40][1],z[15][1]])
Z([3,'invoice-popup-img'])
Z([[7],[3,'invoicePopupImgSrc']])
Z([[7],[3,'ifMask']])
Z(z[41])
Z(z[4])
Z([3,'mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_28=true;
var x=['./hotel/components/invoice/invoice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_28_1()
var xG6=_mz(z,'view-mv',['bind:reportMV',0,'margin',1],[],e,s,gg)
var oH6=_v()
_(xG6,oH6)
if(_oz(z,2,e,s,gg)){oH6.wxVkey=1
var fI6=_mz(z,'view',['catchtap',3,'catchtouchmove',1,'class',2],[],e,s,gg)
var cM6=_n('view')
_rz(z,cM6,'class',6,e,s,gg)
var oN6=_n('view')
_rz(z,oN6,'class',7,e,s,gg)
var lO6=_n('view')
_rz(z,lO6,'class',8,e,s,gg)
var tQ6=_n('text')
var eR6=_oz(z,9,e,s,gg)
_(tQ6,eR6)
_(lO6,tQ6)
var aP6=_v()
_(lO6,aP6)
if(_oz(z,10,e,s,gg)){aP6.wxVkey=1
var bS6=_n('text')
var oT6=_oz(z,11,e,s,gg)
_(bS6,oT6)
_(aP6,bS6)
}
aP6.wxXCkey=1
_(oN6,lO6)
_(cM6,oN6)
var xU6=_n('view')
_rz(z,xU6,'class',12,e,s,gg)
var fW6=_n('view')
_rz(z,fW6,'class',13,e,s,gg)
var hY6=_n('view')
_rz(z,hY6,'class',14,e,s,gg)
var oZ6=_oz(z,15,e,s,gg)
_(hY6,oZ6)
_(fW6,hY6)
var cX6=_v()
_(fW6,cX6)
if(_oz(z,16,e,s,gg)){cX6.wxVkey=1
var c16=_n('view')
_rz(z,c16,'class',17,e,s,gg)
var o26=_oz(z,18,e,s,gg)
_(c16,o26)
_(cX6,c16)
}
cX6.wxXCkey=1
_(xU6,fW6)
var oV6=_v()
_(xU6,oV6)
if(_oz(z,19,e,s,gg)){oV6.wxVkey=1
var l36=_n('view')
_rz(z,l36,'class',20,e,s,gg)
var a46=_v()
_(l36,a46)
if(_oz(z,21,e,s,gg)){a46.wxVkey=1
var e66=_n('view')
_rz(z,e66,'class',22,e,s,gg)
var b76=_v()
_(e66,b76)
if(_oz(z,23,e,s,gg)){b76.wxVkey=1
var o86=_n('text')
var x96=_oz(z,24,e,s,gg)
_(o86,x96)
_(b76,o86)
}
else if(_oz(z,25,e,s,gg)){b76.wxVkey=2
var o06=_n('text')
var fA7=_oz(z,26,e,s,gg)
_(o06,fA7)
_(b76,o06)
}
b76.wxXCkey=1
_(a46,e66)
}
var t56=_v()
_(l36,t56)
if(_oz(z,27,e,s,gg)){t56.wxVkey=1
var cB7=_n('view')
_rz(z,cB7,'class',28,e,s,gg)
_(t56,cB7)
}
else{t56.wxVkey=2
var hC7=_n('view')
_rz(z,hC7,'class',29,e,s,gg)
_(t56,hC7)
}
a46.wxXCkey=1
t56.wxXCkey=1
_(oV6,l36)
}
oV6.wxXCkey=1
_(cM6,xU6)
_(fI6,cM6)
var cJ6=_v()
_(fI6,cJ6)
if(_oz(z,30,e,s,gg)){cJ6.wxVkey=1
var oD7=_n('view')
_rz(z,oD7,'class',31,e,s,gg)
var cE7=_v()
_(oD7,cE7)
var oF7=function(aH7,lG7,tI7,gg){
var bK7=_mz(z,'view',['catchtap',36,'class',1,'data-info',2],[],aH7,lG7,gg)
var oL7=_n('view')
_rz(z,oL7,'class',39,aH7,lG7,gg)
var xM7=_oz(z,40,aH7,lG7,gg)
_(oL7,xM7)
_(bK7,oL7)
_(tI7,bK7)
return tI7
}
cE7.wxXCkey=2
_2z(z,34,oF7,e,s,gg,cE7,'item','index','index')
var oN7=_mz(z,'view',['catchtap',41,'class',1],[],e,s,gg)
var fO7=_oz(z,43,e,s,gg)
_(oN7,fO7)
_(oD7,oN7)
_(cJ6,oD7)
}
var hK6=_v()
_(fI6,hK6)
if(_oz(z,44,e,s,gg)){hK6.wxVkey=1
var cP7=_n('view')
_rz(z,cP7,'class',45,e,s,gg)
var oR7=_n('view')
_rz(z,oR7,'class',46,e,s,gg)
var cS7=_oz(z,47,e,s,gg)
_(oR7,cS7)
_(cP7,oR7)
var oT7=_mz(z,'image',['catchtap',48,'class',1,'src',2],[],e,s,gg)
_(cP7,oT7)
var hQ7=_v()
_(cP7,hQ7)
if(_oz(z,51,e,s,gg)){hQ7.wxVkey=1
var lU7=_n('view')
_rz(z,lU7,'class',52,e,s,gg)
var aV7=_n('view')
_rz(z,aV7,'class',53,e,s,gg)
var tW7=_oz(z,54,e,s,gg)
_(aV7,tW7)
var eX7=_n('view')
_rz(z,eX7,'class',55,e,s,gg)
var bY7=_oz(z,56,e,s,gg)
_(eX7,bY7)
_(aV7,eX7)
var oZ7=_n('view')
_rz(z,oZ7,'class',57,e,s,gg)
var x17=_n('view')
_rz(z,x17,'class',58,e,s,gg)
var o27=_n('text')
_rz(z,o27,'class',59,e,s,gg)
var f37=_oz(z,60,e,s,gg)
_(o27,f37)
_(x17,o27)
var c47=_oz(z,61,e,s,gg)
_(x17,c47)
_(oZ7,x17)
var h57=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(oZ7,h57)
var o67=_n('view')
_rz(z,o67,'class',64,e,s,gg)
var c77=_n('text')
_rz(z,c77,'class',65,e,s,gg)
var o87=_oz(z,66,e,s,gg)
_(c77,o87)
_(o67,c77)
var l97=_oz(z,67,e,s,gg)
_(o67,l97)
_(oZ7,o67)
var a07=_mz(z,'image',['class',68,'src',1],[],e,s,gg)
_(oZ7,a07)
_(aV7,oZ7)
_(lU7,aV7)
_(hQ7,lU7)
}
else{hQ7.wxVkey=2
var tA8=_n('view')
var eB8=_n('view')
_rz(z,eB8,'class',70,e,s,gg)
var bC8=_oz(z,71,e,s,gg)
_(eB8,bC8)
var oD8=_v()
_(eB8,oD8)
var xE8=function(fG8,oF8,cH8,gg){
var oJ8=_n('view')
_rz(z,oJ8,'class',76,fG8,oF8,gg)
var cK8=_oz(z,77,fG8,oF8,gg)
_(oJ8,cK8)
_(cH8,oJ8)
return cH8
}
oD8.wxXCkey=2
_2z(z,74,xE8,e,s,gg,oD8,'item','index','index')
_(tA8,eB8)
var oL8=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(tA8,oL8)
_(hQ7,tA8)
}
hQ7.wxXCkey=1
hQ7.wxXCkey=3
hQ7.wxXCkey=3
_(hK6,cP7)
}
var oL6=_v()
_(fI6,oL6)
if(_oz(z,80,e,s,gg)){oL6.wxVkey=1
var lM8=_mz(z,'view',['catchtap',81,'catchtouchmove',1,'class',2],[],e,s,gg)
_(oL6,lM8)
}
cJ6.wxXCkey=1
hK6.wxXCkey=1
hK6.wxXCkey=3
oL6.wxXCkey=1
_(oH6,fI6)
}
oH6.wxXCkey=1
oH6.wxXCkey=3
_(r,xG6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/invoice/invoice.wxml'] = [$gwx35_XC_28, './hotel/components/invoice/invoice.wxml'];else __wxAppCode__['hotel/components/invoice/invoice.wxml'] = $gwx35_XC_28( './hotel/components/invoice/invoice.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/components/invoice/invoice.wxss'] = setCssToHead([".",[1],"arrow{font-size:0;height:",[0,12],";position:relative;width:",[0,12],"}\n.",[1],"arrow,.",[1],"arrow:after{display:inline-block}\n.",[1],"arrow:after{border-bottom:",[0,2]," solid;border-left:",[0,2]," solid;content:\x22\x22;height:100%;left:0;position:absolute;top:0;transform:translateX(25%) rotate(45deg);width:100%}\n.",[1],"arrow-up{transform:rotateZ(90deg)}\n.",[1],"arrow-right{transform:rotateZ(180deg)}\n.",[1],"arrow-down{transform:rotateZ(270deg)}\n.",[1],"invoice-wrap{background-color:#fff;box-sizing:border-box;padding:0 0 0 ",[0,32],"}\n.",[1],"invoice-wrap_buy{margin-top:",[0,19],"}\n.",[1],"invoice-item{display:flex;padding:",[0,10]," ",[0,32]," ",[0,10]," 0}\n.",[1],"invoice-item_order{padding:0 ",[0,32]," 0 0}\n.",[1],"invoice-left{width:",[0,168],"}\n.",[1],"invoice-left-title{color:#797979;display:inline-block;font-family:PingFangSC-Light;font-size:",[0,28],";line-height:",[0,88],";position:relative}\n.",[1],"invoice-left-title_buy{color:#202020}\n.",[1],"invoice-right{align-items:center;display:flex;justify-content:space-between;width:calc(100% - ",[0,168],")}\n.",[1],"invoice-right-desc{display:flex;flex-direction:column}\n.",[1],"invoice-right-content{color:#202020;font-family:PingFangSC-Regular;font-size:",[0,28],"}\n.",[1],"invoice-right-remarks{color:#999;font-size:",[0,24],"}\n.",[1],"invoice-right-icon{align-items:center;color:#999;display:flex;float:right}\n.",[1],"invoice-right-icon .",[1],"order-desc{color:#0082e0;font-family:PingFangSC-Regular;font-size:",[0,24],"}\n.",[1],"invoice-right-icon .",[1],"blue-icon{color:#0082e0;height:",[0,10],";margin-left:",[0,8],";width:",[0,10],"}\n.",[1],"invoice-right-icon .",[1],"phone{background-image:url(https://p0.meituan.net/travelcube/a344d79d55dfebed7ff568202b0bf6102315.png@26w_26h_80q);background-size:cover;height:",[0,26],";width:",[0,26],"}\n.",[1],"invoice-popup{background-color:#fff;background:#fff;border-radius:",[0,20]," ",[0,20]," 0 0;bottom:0;left:0;padding:0 ",[0,24],";position:fixed;right:0;z-index:31}\n.",[1],"invoice-popup-title0{color:#202020;font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:400;line-height:",[0,32],";margin-top:",[0,30],";text-align:center}\n.",[1],"invoice-popup-close{height:",[0,24],";position:absolute;right:",[0,34],";top:",[0,37.8],";width:",[0,24],"}\n.",[1],"invoice-popup-title1{color:#202020;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,30],";margin-top:",[0,50],"}\n.",[1],"invoice-popup-title1-sub{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;margin-top:",[0,8],"}\n.",[1],"invoice-popup-title1-sub:first-child{margin-top:",[0,20],"}\n.",[1],"invoice-popup-img{height:",[0,572],";margin:",[0,24]," 0 ",[0,59],";width:",[0,702],"}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup{padding-top:",[0,48],"}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup-title{color:#202020;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;letter-spacing:0;line-height:",[0,28],"}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup-title-sub{font-family:PingFangSC-Regular;font-weight:400;padding:",[0,18]," 0 ",[0,24],"}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup-main{background-image:linear-gradient(180deg,rgba(255,209,0,.1),rgba(255,209,0,.06));border-top-left-radius:",[0,30],";border-top-right-radius:",[0,30],";margin:0 ",[0,-24],";padding:0 ",[0,24]," ",[0,30],"}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup-main-title{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,26],";padding-top:",[0,24],"}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup-main-title-index{font-family:MTfin-bold2 0;font-size:",[0,32],";letter-spacing:0}\n.",[1],"invoice-popup .",[1],"roomCard-invoice-popup-main-img{border-radius:",[0,24],";height:",[0,208],";margin-top:",[0,24],";width:100%}\n.",[1],"phonenum-wrap{background-color:#fff;bottom:0;left:0;position:fixed;right:0;z-index:31}\n.",[1],"phonenum-wrap .",[1],"num-list{border-bottom:",[0,1]," solid #e8e8e8;color:#0082e0;display:flex;font-family:PingFangSC-Regular;font-size:",[0,40],";justify-content:center;line-height:",[0,40],";padding:",[0,30]," 0}\n.",[1],"phonenum-wrap .",[1],"cancel-btn{margin-top:",[0,20],"}\n.",[1],"phonenum-wrap .",[1],"cancel-btn-ipx{padding-bottom:",[0,68],"}\n.",[1],"mask{background-color:rgba(0,0,0,.5);bottom:0;left:0;position:fixed;right:0;top:0;width:100%;z-index:30}\n",],undefined,{path:"./hotel/components/invoice/invoice.wxss"});
}