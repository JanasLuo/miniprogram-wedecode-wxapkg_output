$gwx14_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_102 || [];
function gz$gwx14_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'qr-list'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]],[[7],[3,'currentItem']]],[[6],[[7],[3,'currentItem']],[3,'qrCode']]])
Z([3,'inditor-container'])
Z([3,'current-index'])
Z([a,[[2,'+'],[[7],[3,'currentIndex']],[1,1]]])
Z([a,[3,'/'],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'currentItem']],[[6],[[7],[3,'currentItem']],[3,'qrCode']]])
Z([[6],[[7],[3,'currentItem']],[3,'statusUrl']])
Z([a,[3,'status-icon '],[[2,'?:'],[[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]]],[1,''],[1,'status-icon-single']]])
Z(z[8])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'currentItem']],[3,'statusUrl']]],[[7],[3,'showSendIcon']]])
Z([a,z[9][1],z[9][2]])
Z([[7],[3,'showSendIcon']])
Z([[7],[3,'currentItem']])
Z([3,'handleMove'])
Z([3,'flex-box'])
Z([3,'handleLeft'])
Z([3,'left'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([3,'arrow'])
Z([[2,'?:'],[[7],[3,'hasPre']],[1,'https://s0.pipi.cn/wxapp/images/show/order/arrow-left.png'],[1,'https://s0.pipi.cn/wxapp/images/show/order/arrow-left-disable.png']])
Z([3,'middle'])
Z(z[14])
Z([3,''])
Z([[7],[3,'isPartRefund']])
Z(z[14])
Z([[2,'==='],[[6],[[7],[3,'currentItem']],[3,'status']],[1,1]])
Z([3,'modal'])
Z([3,'handleRight'])
Z([3,'right'])
Z(z[19])
Z(z[20])
Z([[2,'?:'],[[7],[3,'hasNext']],[1,'https://s0.pipi.cn/wxapp/images/show/order/arrow-right.png'],[1,'https://s0.pipi.cn/wxapp/images/show/order/arrow-right-disable.png']])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'textCode']],[[2,'!'],[[2,'&&'],[[7],[3,'isPartRefund']],[[6],[[7],[3,'currentItem']],[3,'refunded']]]]])
Z([3,'flex-center'])
Z([[6],[[7],[3,'currentItem']],[3,'refreshInterval']])
Z([3,'txt-code'])
Z([a,[[6],[[7],[3,'currentItem']],[3,'textCode']]])
Z([3,'code-tip red'])
Z([3,'截图无效'])
Z([3,'shadow-box'])
Z([a,[[6],[[7],[3,'currentItem']],[3,'name']],[3,'：']])
Z([3,'font-bold'])
Z([a,z[38][1]])
Z([[7],[3,'currentIsRefund']])
Z([3,'refund'])
Z([3,'已退票'])
Z([3,'ticket-info'])
Z([[6],[[7],[3,'currentItem']],[3,'seatPositionInfo']])
Z([a,[3,'ticket-name '],[[2,'?:'],[[6],[[7],[3,'currentItem']],[3,'alignCenter']],[1,'alignCenter'],[1,'']]])
Z([a,[[6],[[7],[3,'currentItem']],[3,'seatPositionInfo']]])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'hasAreaRemark']],[[6],[[7],[3,'currentItem']],[3,'areaRemark']]])
Z([3,'area-remark'])
Z([a,[[6],[[7],[3,'currentItem']],[3,'areaRemark']]])
Z([a,[3,'price '],z[50][2],[3,' '],[[2,'?:'],[[6],[[7],[3,'currentItem']],[3,'seatPositionInfo']],[1,''],[1,'mt0']],[3,' '],[[2,'?:'],[[6],[[7],[3,'currentItem']],[3,'onlyShowPrice']],[1,'bold'],[1,'']]])
Z([a,[[6],[[7],[3,'currentItem']],[3,'priceInfo']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'list']],[[7],[3,'currentIndex']]],[3,'customizeRemarkList']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'list']],[[7],[3,'currentIndex']]],[3,'customizeRemarkList']],[3,'length']],[1,0]]],[[2,'!=='],[[7],[3,'fetchTicketType']],[1,2]]])
Z([[6],[[6],[[7],[3,'list']],[[7],[3,'currentIndex']]],[3,'customizeRemarkList']])
Z([3,'ticket-tip'])
Z([a,[[7],[3,'item']]])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannel']],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannelLogo']]],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'admissionChannel']],[[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']]]])
Z([3,'logoEntry'])
Z([3,'entry_text'])
Z([a,[[2,'?:'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannel']],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'admissionChannel']],[1,'']],[1,'']]])
Z([3,'entry_logo_con'])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannelLogo']],[[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']]])
Z([3,'entry_logo'])
Z([[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']])
Z([[6],[[7],[3,'currentItem']],[3,'remark']])
Z([3,'ticket-desc'])
Z([a,[3,'备注：'],[[6],[[7],[3,'currentItem']],[3,'remark']]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_102=true;
var x=['./pages/showsubs/order/components/qr-list-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_102_1()
var a0ID=_v()
_(r,a0ID)
if(_oz(z,0,e,s,gg)){a0ID.wxVkey=1
var tAJD=_n('view')
_rz(z,tAJD,'class',1,e,s,gg)
var eBJD=_v()
_(tAJD,eBJD)
if(_oz(z,2,e,s,gg)){eBJD.wxVkey=1
var xEJD=_n('view')
_rz(z,xEJD,'class',3,e,s,gg)
var oFJD=_n('view')
var fGJD=_n('text')
_rz(z,fGJD,'class',4,e,s,gg)
var cHJD=_oz(z,5,e,s,gg)
_(fGJD,cHJD)
_(oFJD,fGJD)
var hIJD=_oz(z,6,e,s,gg)
_(oFJD,hIJD)
_(xEJD,oFJD)
_(eBJD,xEJD)
}
var bCJD=_v()
_(tAJD,bCJD)
if(_oz(z,7,e,s,gg)){bCJD.wxVkey=1
var oJJD=_v()
_(bCJD,oJJD)
if(_oz(z,8,e,s,gg)){oJJD.wxVkey=1
var oLJD=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oJJD,oLJD)
}
var cKJD=_v()
_(bCJD,cKJD)
if(_oz(z,11,e,s,gg)){cKJD.wxVkey=1
var lMJD=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(cKJD,lMJD)
}
oJJD.wxXCkey=1
cKJD.wxXCkey=1
}
var oDJD=_v()
_(tAJD,oDJD)
if(_oz(z,14,e,s,gg)){oDJD.wxVkey=1
var oRJD=_mz(z,'view',['bind:touchmove',15,'class',1],[],e,s,gg)
var xSJD=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var oTJD=_v()
_(xSJD,oTJD)
if(_oz(z,19,e,s,gg)){oTJD.wxVkey=1
var fUJD=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(oTJD,fUJD)
}
oTJD.wxXCkey=1
_(oRJD,xSJD)
var cVJD=_n('view')
_rz(z,cVJD,'class',22,e,s,gg)
var hWJD=_v()
_(cVJD,hWJD)
if(_oz(z,23,e,s,gg)){hWJD.wxVkey=1
var cYJD=_mz(z,'qr-img-v2',['bind:refreshCodeTime',24,'isPartRefund',1,'qrObj',2],[],e,s,gg)
_(hWJD,cYJD)
}
var oXJD=_v()
_(cVJD,oXJD)
if(_oz(z,27,e,s,gg)){oXJD.wxVkey=1
var oZJD=_n('view')
_rz(z,oZJD,'class',28,e,s,gg)
_(oXJD,oZJD)
}
hWJD.wxXCkey=1
hWJD.wxXCkey=3
oXJD.wxXCkey=1
_(oRJD,cVJD)
var l1JD=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var a2JD=_v()
_(l1JD,a2JD)
if(_oz(z,31,e,s,gg)){a2JD.wxVkey=1
var t3JD=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(a2JD,t3JD)
}
a2JD.wxXCkey=1
_(oRJD,l1JD)
_(oDJD,oRJD)
var aNJD=_v()
_(oDJD,aNJD)
if(_oz(z,34,e,s,gg)){aNJD.wxVkey=1
var e4JD=_n('view')
_rz(z,e4JD,'class',35,e,s,gg)
var b5JD=_v()
_(e4JD,b5JD)
if(_oz(z,36,e,s,gg)){b5JD.wxVkey=1
var o6JD=_n('view')
var x7JD=_n('view')
_rz(z,x7JD,'class',37,e,s,gg)
var o8JD=_oz(z,38,e,s,gg)
_(x7JD,o8JD)
_(o6JD,x7JD)
var f9JD=_n('view')
_rz(z,f9JD,'class',39,e,s,gg)
var c0JD=_oz(z,40,e,s,gg)
_(f9JD,c0JD)
_(o6JD,f9JD)
_(b5JD,o6JD)
}
else{b5JD.wxVkey=2
var hAKD=_n('view')
_rz(z,hAKD,'class',41,e,s,gg)
var oBKD=_oz(z,42,e,s,gg)
_(hAKD,oBKD)
var cCKD=_n('text')
_rz(z,cCKD,'class',43,e,s,gg)
var oDKD=_oz(z,44,e,s,gg)
_(cCKD,oDKD)
_(hAKD,cCKD)
_(b5JD,hAKD)
}
b5JD.wxXCkey=1
_(aNJD,e4JD)
}
var tOJD=_v()
_(oDJD,tOJD)
if(_oz(z,45,e,s,gg)){tOJD.wxVkey=1
var lEKD=_n('view')
_rz(z,lEKD,'class',46,e,s,gg)
var aFKD=_oz(z,47,e,s,gg)
_(lEKD,aFKD)
_(tOJD,lEKD)
}
var tGKD=_n('view')
_rz(z,tGKD,'class',48,e,s,gg)
var eHKD=_v()
_(tGKD,eHKD)
if(_oz(z,49,e,s,gg)){eHKD.wxVkey=1
var xKKD=_n('view')
_rz(z,xKKD,'class',50,e,s,gg)
var oLKD=_oz(z,51,e,s,gg)
_(xKKD,oLKD)
_(eHKD,xKKD)
}
var bIKD=_v()
_(tGKD,bIKD)
if(_oz(z,52,e,s,gg)){bIKD.wxVkey=1
var fMKD=_n('view')
_rz(z,fMKD,'class',53,e,s,gg)
var cNKD=_oz(z,54,e,s,gg)
_(fMKD,cNKD)
_(bIKD,fMKD)
}
var hOKD=_n('view')
_rz(z,hOKD,'class',55,e,s,gg)
var oPKD=_oz(z,56,e,s,gg)
_(hOKD,oPKD)
_(tGKD,hOKD)
var oJKD=_v()
_(tGKD,oJKD)
if(_oz(z,57,e,s,gg)){oJKD.wxVkey=1
var cQKD=_n('view')
var oRKD=_v()
_(cQKD,oRKD)
var lSKD=function(tUKD,aTKD,eVKD,gg){
var oXKD=_n('view')
_rz(z,oXKD,'class',59,tUKD,aTKD,gg)
var xYKD=_oz(z,60,tUKD,aTKD,gg)
_(oXKD,xYKD)
_(eVKD,oXKD)
return eVKD
}
oRKD.wxXCkey=2
_2z(z,58,lSKD,e,s,gg,oRKD,'item','index','')
_(oJKD,cQKD)
}
eHKD.wxXCkey=1
bIKD.wxXCkey=1
oJKD.wxXCkey=1
_(oDJD,tGKD)
var ePJD=_v()
_(oDJD,ePJD)
if(_oz(z,61,e,s,gg)){ePJD.wxVkey=1
var oZKD=_n('view')
_rz(z,oZKD,'class',62,e,s,gg)
var f1KD=_n('view')
_rz(z,f1KD,'class',63,e,s,gg)
var c2KD=_oz(z,64,e,s,gg)
_(f1KD,c2KD)
_(oZKD,f1KD)
var h3KD=_n('view')
_rz(z,h3KD,'class',65,e,s,gg)
var o4KD=_v()
_(h3KD,o4KD)
if(_oz(z,66,e,s,gg)){o4KD.wxVkey=1
var c5KD=_mz(z,'image',['class',67,'src',1],[],e,s,gg)
_(o4KD,c5KD)
}
o4KD.wxXCkey=1
_(oZKD,h3KD)
_(ePJD,oZKD)
}
var bQJD=_v()
_(oDJD,bQJD)
if(_oz(z,69,e,s,gg)){bQJD.wxVkey=1
var o6KD=_n('view')
_rz(z,o6KD,'class',70,e,s,gg)
var l7KD=_oz(z,71,e,s,gg)
_(o6KD,l7KD)
_(bQJD,o6KD)
}
aNJD.wxXCkey=1
tOJD.wxXCkey=1
ePJD.wxXCkey=1
bQJD.wxXCkey=1
}
eBJD.wxXCkey=1
bCJD.wxXCkey=1
oDJD.wxXCkey=1
oDJD.wxXCkey=3
_(a0ID,tAJD)
}
a0ID.wxXCkey=1
a0ID.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/qr-list-v2/index.wxml'] = [$gwx14_XC_102, './pages/showsubs/order/components/qr-list-v2/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/qr-list-v2/index.wxml'] = $gwx14_XC_102( './pages/showsubs/order/components/qr-list-v2/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/order/components/qr-list-v2/index.wxss'] = setCssToHead([".",[1],"qr-list{background-color:#fff;position:relative}\n.",[1],"qr-list .",[1],"status-icon{height:",[0,152],";position:absolute;right:",[0,16],";top:",[0,0],";width:",[0,152],";z-index:100}\n.",[1],"qr-list .",[1],"status-icon-single{top:",[0,30],"}\n.",[1],"qr-list .",[1],"flex-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"qr-list .",[1],"flex-box .",[1],"left{-webkit-flex:1;flex:1;padding-left:",[0,40],"}\n.",[1],"qr-list .",[1],"flex-box .",[1],"middle{-webkit-flex-grow:1;flex-grow:1;-webkit-flex-shrink:0;flex-shrink:0;overflow:hidden;position:relative}\n.",[1],"qr-list .",[1],"flex-box .",[1],"middle .",[1],"qr-code{height:100%;width:100%}\n.",[1],"qr-list .",[1],"flex-box .",[1],"middle .",[1],"modal{background-color:hsla(0,0%,100%,.7);bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"qr-list .",[1],"flex-box .",[1],"middle .",[1],"modal-background{-webkit-align-items:center;align-items:center;background:linear-gradient(137deg,#fbfbfb,#f5f5f5 100%,#f5f5f5 0);border-radius:",[0,8],";bottom:0;color:#adadad;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,28],";font-weight:700;-webkit-justify-content:center;justify-content:center;left:0;position:absolute;right:0;top:0}\n.",[1],"qr-list .",[1],"flex-box .",[1],"middle .",[1],"modal-background .",[1],"refresh{color:#f03d37}\n.",[1],"qr-list .",[1],"flex-box .",[1],"right{-webkit-flex:1;flex:1;padding-right:",[0,40],";text-align:right}\n.",[1],"qr-list .",[1],"flex-center{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;text-align:center;width:100%}\n.",[1],"qr-list .",[1],"shadow-box{background:#f5f5f5;border-radius:",[0,8],";color:#333;font-size:",[0,28],";height:",[0,64],";line-height:",[0,64],";margin-top:",[0,20],";padding:0 ",[0,14],";text-align:center}\n.",[1],"qr-list .",[1],"inditor-container{color:#999;display:-webkit-flex;display:flex;font-size:",[0,32],";-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"qr-list .",[1],"inditor-container .",[1],"current-index{color:#333;font-size:",[0,36],"}\n.",[1],"qr-list .",[1],"font-bold{font-weight:700}\n.",[1],"qr-list .",[1],"arrow{height:",[0,48],";width:",[0,32],";z-index:10000}\n.",[1],"qr-list .",[1],"txt-code{color:#999;font-size:",[0,24],";line-height:",[0,44],";min-height:",[0,44],";word-break:break-all}\n.",[1],"qr-list .",[1],"refund{-webkit-align-items:center;align-items:center;background:#f5f5f5;border-radius:",[0,8],";color:#b8b8b8;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;height:",[0,64],";-webkit-justify-content:center;justify-content:center;line-height:",[0,44],";margin:0 auto;width:",[0,336],"}\n.",[1],"qr-list .",[1],"code-tip{color:#999;font-size:",[0,24],";line-height:",[0,38],"}\n.",[1],"qr-list .",[1],"code-tip.",[1],"red{color:#f03d37;font-weight:700}\n.",[1],"qr-list .",[1],"ticket-info{padding:",[0,40]," ",[0,50]," ",[0,0],";text-align:left}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"price{color:#333;font-size:",[0,28],";line-height:",[0,44],";margin-top:",[0,32],"}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"price.",[1],"alignCenter{text-align:center}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"price.",[1],"mt0{margin-top:0}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"price.",[1],"bold{font-weight:700}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"ticket-tip{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin:",[0,10]," auto 0;text-align:center}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"ticket-name{color:#333;font-size:",[0,32],";font-weight:700;line-height:",[0,44],"}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"ticket-name.",[1],"alignCenter{text-align:center}\n.",[1],"qr-list .",[1],"ticket-info .",[1],"area-remark{color:#666;font-size:",[0,26],";padding-top:",[0,8],"}\n.",[1],"qr-list .",[1],"logoEntry{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,32]," ",[0,50]," 0;position:relative}\n.",[1],"qr-list .",[1],"logoEntry .",[1],"entry_text{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#333;display:-webkit-box;-webkit-flex:1;flex:1;font-size:",[0,28],";line-height:",[0,44],";overflow:hidden;padding-right:",[0,200],";text-overflow:ellipsis}\n.",[1],"qr-list .",[1],"logoEntry .",[1],"entry_logo_con{height:",[0,88],";position:absolute;right:",[0,50],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,176],"}\n.",[1],"qr-list .",[1],"logoEntry .",[1],"entry_logo{border:",[0,1]," solid #e0e0e0;border-radius:",[0,8],";display:block;height:",[0,88],";width:",[0,176],"}\n.",[1],"qr-list .",[1],"ticket-desc{color:#999;font-size:",[0,26],";line-height:",[0,36],";padding:",[0,32]," ",[0,50]," 0;text-align:left}\n.",[1],"qr-list .",[1],"extra-inf{margin-top:",[0,40],";padding:0 ",[0,70],";text-align:center}\n.",[1],"qr-list .",[1],"extra-inf .",[1],"name{color:#333;font-size:",[0,28],";line-height:",[0,42],"}\n.",[1],"qr-list .",[1],"extra-inf .",[1],"tips{color:#999;font-size:",[0,24],";line-height:",[0,36],"}\n",],undefined,{path:"./pages/showsubs/order/components/qr-list-v2/index.wxss"});
}