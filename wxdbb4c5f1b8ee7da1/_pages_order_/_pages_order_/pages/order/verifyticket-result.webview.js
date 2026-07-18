$gwx8_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_22 || [];
function gz$gwx8_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[2,'==='],[[7],[3,'verifyResult']],[1,'success']])
Z([3,'ticket-detail'])
Z([[6],[[7],[3,'ticketData']],[3,'movieName']])
Z([3,'ticket-detail-title text-ellipsis'])
Z([a,[[6],[[7],[3,'ticketData']],[3,'movieName']]])
Z([[6],[[7],[3,'ticketData']],[3,'showTime']])
Z([3,'ticket-detail-text text-time'])
Z([a,[[6],[[7],[3,'ticketData']],[3,'showTime']]])
Z([[6],[[7],[3,'ticketData']],[3,'cinemaName']])
Z([3,'ticket-detail-text text-cinema text-ellipsis'])
Z([a,[[6],[[7],[3,'ticketData']],[3,'cinemaName']]])
Z([[2,'&&'],[[6],[[7],[3,'ticketData']],[3,'hallName']],[[6],[[7],[3,'ticketData']],[3,'seatNo']]])
Z([3,'ticket-detail-text text-seat'])
Z([a,[[6],[[7],[3,'ticketData']],[3,'hallName']],[3,' '],[[6],[[7],[3,'ticketData']],[3,'seatNo']]])
Z([[2,'&&'],[[6],[[7],[3,'ticketData']],[3,'price']],[[6],[[7],[3,'ticketData']],[3,'serviceFee']]])
Z([3,'ticket-detail-price'])
Z([3,'price-text-wrap'])
Z([3,'price-text ticket-price'])
Z([a,[3,'票价:'],[[6],[[7],[3,'ticketData']],[3,'price']],[3,'元']])
Z([3,'price-text service-price'])
Z([a,[3,'服务费:'],[[6],[[7],[3,'ticketData']],[3,'serviceFee']],z[19][3]])
Z([3,'total-price'])
Z([3,'total-price-title'])
Z([3,'总价:'])
Z([3,'total-price-number'])
Z([3,'price-number'])
Z([a,[[6],[[7],[3,'ticketData']],[3,'totalPrice']]])
Z([3,'price-unit'])
Z(z[19][3])
Z([3,'fail-detail'])
Z([3,'fail-image'])
Z([3,'https://s0.pipi.cn/wxapp/images/warning.png'])
Z([3,'fail-message'])
Z([3,'暂无相关信息'])
Z([3,'remind'])
Z([[2,'!'],[[7],[3,'hasFeedBack']]])
Z([3,'remind-message'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'verifyResult']],[1,'success']],[1,'若当前信息与您所购电影票信息不符，请进行反馈'],[1,'若无法查询到相关信息，请进行反馈']]])
Z(z[37])
Z([3,'我们已接收到信息不符反馈，感谢支持'])
Z(z[36])
Z([3,'oneClickFeedBack'])
Z([3,'button feedback-button'])
Z([3,'一键反馈'])
Z([3,'toPreviousPage'])
Z([3,'button cancel-button'])
Z([3,'返回'])
Z([[7],[3,'isToastShow']])
Z([a,[3,'toast-contains-image '],[[2,'?:'],[[7],[3,'isFeedBackSuccess']],[1,'success-image'],[1,'fail-image']]])
Z([3,'toast-text'])
Z([a,[3,'反馈'],[[2,'?:'],[[7],[3,'isFeedBackSuccess']],[1,'成功'],[1,'失败']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_22=true;
var x=['./pages/order/verifyticket-result.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_22_1()
var t9MB=e_[x[0]].j
var bANB=_n('view')
_rz(z,bANB,'class',0,e,s,gg)
var oBNB=_v()
_(bANB,oBNB)
if(_oz(z,1,e,s,gg)){oBNB.wxVkey=1
var oDNB=_n('view')
_rz(z,oDNB,'class',2,e,s,gg)
var fENB=_v()
_(oDNB,fENB)
if(_oz(z,3,e,s,gg)){fENB.wxVkey=1
var oJNB=_n('view')
_rz(z,oJNB,'class',4,e,s,gg)
var lKNB=_oz(z,5,e,s,gg)
_(oJNB,lKNB)
_(fENB,oJNB)
}
var cFNB=_v()
_(oDNB,cFNB)
if(_oz(z,6,e,s,gg)){cFNB.wxVkey=1
var aLNB=_n('view')
_rz(z,aLNB,'class',7,e,s,gg)
var tMNB=_oz(z,8,e,s,gg)
_(aLNB,tMNB)
_(cFNB,aLNB)
}
var hGNB=_v()
_(oDNB,hGNB)
if(_oz(z,9,e,s,gg)){hGNB.wxVkey=1
var eNNB=_n('view')
_rz(z,eNNB,'class',10,e,s,gg)
var bONB=_oz(z,11,e,s,gg)
_(eNNB,bONB)
_(hGNB,eNNB)
}
var oHNB=_v()
_(oDNB,oHNB)
if(_oz(z,12,e,s,gg)){oHNB.wxVkey=1
var oPNB=_n('view')
_rz(z,oPNB,'class',13,e,s,gg)
var xQNB=_oz(z,14,e,s,gg)
_(oPNB,xQNB)
_(oHNB,oPNB)
}
var cINB=_v()
_(oDNB,cINB)
if(_oz(z,15,e,s,gg)){cINB.wxVkey=1
var oRNB=_n('view')
_rz(z,oRNB,'class',16,e,s,gg)
var fSNB=_n('view')
_rz(z,fSNB,'class',17,e,s,gg)
var cTNB=_n('text')
_rz(z,cTNB,'class',18,e,s,gg)
var hUNB=_oz(z,19,e,s,gg)
_(cTNB,hUNB)
_(fSNB,cTNB)
var oVNB=_n('text')
_rz(z,oVNB,'class',20,e,s,gg)
var cWNB=_oz(z,21,e,s,gg)
_(oVNB,cWNB)
_(fSNB,oVNB)
_(oRNB,fSNB)
var oXNB=_n('view')
_rz(z,oXNB,'class',22,e,s,gg)
var lYNB=_n('view')
_rz(z,lYNB,'class',23,e,s,gg)
var aZNB=_oz(z,24,e,s,gg)
_(lYNB,aZNB)
_(oXNB,lYNB)
var t1NB=_n('view')
_rz(z,t1NB,'class',25,e,s,gg)
var e2NB=_n('text')
_rz(z,e2NB,'class',26,e,s,gg)
var b3NB=_oz(z,27,e,s,gg)
_(e2NB,b3NB)
_(t1NB,e2NB)
var o4NB=_n('text')
_rz(z,o4NB,'class',28,e,s,gg)
var x5NB=_oz(z,29,e,s,gg)
_(o4NB,x5NB)
_(t1NB,o4NB)
_(oXNB,t1NB)
_(oRNB,oXNB)
_(cINB,oRNB)
}
fENB.wxXCkey=1
cFNB.wxXCkey=1
hGNB.wxXCkey=1
oHNB.wxXCkey=1
cINB.wxXCkey=1
_(oBNB,oDNB)
}
else{oBNB.wxVkey=2
var o6NB=_n('view')
_rz(z,o6NB,'class',30,e,s,gg)
var f7NB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(o6NB,f7NB)
var c8NB=_n('view')
_rz(z,c8NB,'class',33,e,s,gg)
var h9NB=_oz(z,34,e,s,gg)
_(c8NB,h9NB)
_(o6NB,c8NB)
_(oBNB,o6NB)
}
var o0NB=_n('view')
_rz(z,o0NB,'class',35,e,s,gg)
var cAOB=_v()
_(o0NB,cAOB)
if(_oz(z,36,e,s,gg)){cAOB.wxVkey=1
var oBOB=_n('text')
_rz(z,oBOB,'class',37,e,s,gg)
var lCOB=_oz(z,38,e,s,gg)
_(oBOB,lCOB)
_(cAOB,oBOB)
}
else{cAOB.wxVkey=2
var aDOB=_n('text')
_rz(z,aDOB,'class',39,e,s,gg)
var tEOB=_oz(z,40,e,s,gg)
_(aDOB,tEOB)
_(cAOB,aDOB)
}
cAOB.wxXCkey=1
_(bANB,o0NB)
var xCNB=_v()
_(bANB,xCNB)
if(_oz(z,41,e,s,gg)){xCNB.wxVkey=1
var eFOB=_mz(z,'view',['bindtap',42,'class',1],[],e,s,gg)
var bGOB=_oz(z,44,e,s,gg)
_(eFOB,bGOB)
_(xCNB,eFOB)
}
var oHOB=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var xIOB=_oz(z,47,e,s,gg)
_(oHOB,xIOB)
_(bANB,oHOB)
oBNB.wxXCkey=1
xCNB.wxXCkey=1
_(r,bANB)
var e0MB=_v()
_(r,e0MB)
if(_oz(z,48,e,s,gg)){e0MB.wxVkey=1
var oJOB=_n('view')
_rz(z,oJOB,'class',49,e,s,gg)
var fKOB=_n('view')
_rz(z,fKOB,'class',50,e,s,gg)
var cLOB=_oz(z,51,e,s,gg)
_(fKOB,cLOB)
_(oJOB,fKOB)
_(e0MB,oJOB)
}
_ic(x[1],e_,x[0],e,s,r,gg);
e0MB.wxXCkey=1
t9MB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/verifyticket-result.wxml'] = [$gwx8_XC_22, './pages/order/verifyticket-result.wxml'];else __wxAppCode__['pages/order/verifyticket-result.wxml'] = $gwx8_XC_22( './pages/order/verifyticket-result.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/order/verifyticket-result.wxss'] = setCssToHead([".",[1],"ticket-detail{background-color:#fff;border:",[0,1]," solid #e6e6e6;border-radius:",[0,12],";box-sizing:border-box;margin:",[0,30]," auto ",[0,54],";padding:",[0,30]," ",[0,30.6]," ",[0,36],";position:relative;width:",[0,670],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-title{font-size:",[0,38],";margin:",[0,5]," 0 ",[0,30],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-text{color:#666;font-size:",[0,28],"}\n.",[1],"ticket-detail .",[1],"text-cinema,.",[1],"ticket-detail .",[1],"text-time{margin-bottom:",[0,18],"}\n.",[1],"ticket-detail .",[1],"text-seat{margin-bottom:",[0,42],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price{border-top:",[0,1]," solid #e6e6e6;display:-webkit-flex;display:flex;font-size:",[0,28],";-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"price-text-wrap{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin:",[0,20]," ",[0,20]," 0 0;width:",[0,410],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"price-text-wrap .",[1],"price-text{color:#999}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"price-text-wrap .",[1],"ticket-price{margin-right:",[0,40.1],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"total-price{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,20],";width:",[0,190],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"total-price .",[1],"total-price-title{margin-right:",[0,10],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"total-price .",[1],"total-price-number{position:relative;top:",[0,6],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"total-price .",[1],"total-price-number .",[1],"price-number{color:#f03d37;font-size:",[0,45],";margin-right:",[0,6],"}\n.",[1],"ticket-detail .",[1],"ticket-detail-price .",[1],"total-price .",[1],"total-price-number .",[1],"price-unit{bottom:",[0,2],";color:#f03d37;position:relative}\n.",[1],"fail-detail{margin:",[0,105.3]," 0 ",[0,96],"}\n.",[1],"fail-detail .",[1],"fail-image{height:",[0,139.5],";left:50%;margin-bottom:",[0,23.2],";position:relative;-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:",[0,139.5],"}\n.",[1],"fail-detail .",[1],"fail-message{font-size:",[0,34],";text-align:center}\n.",[1],"remind{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,34],";width:100%}\n.",[1],"remind .",[1],"remind-message{color:#999;font-size:",[0,26],"}\n.",[1],"button{border-radius:",[0,45],";font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";margin:0 auto ",[0,30],";position:relative;text-align:center;width:",[0,670],"}\n.",[1],"feedback-button{background-color:#f03d37;color:#fff}\n.",[1],"cancel-button{border:",[0,2]," solid #ccc;color:#666}\n.",[1],"toast-contains-image{background-color:hsla(0,0%,7%,.8);border-radius:",[0,20],";box-sizing:border-box;color:#fff;font-size:",[0,28],";height:",[0,254],";left:50%;padding:",[0,168]," 0 ",[0,54],";position:fixed;text-align:center;top:",[0,415],";-webkit-transform:translate(-50%,0);transform:translate(-50%,0);width:",[0,280],";z-index:1000}\n.",[1],"success-image{background-image:url(https://s0.pipi.cn/wxapp/images/success.png)}\n.",[1],"fail-image,.",[1],"success-image{background-position:center ",[0,60],";background-repeat:no-repeat;background-size:",[0,80]," ",[0,80],"}\n.",[1],"fail-image{background-image:url(https://s0.pipi.cn/wxapp/images/error.png)}\n",],undefined,{path:"./pages/order/verifyticket-result.wxss"});
}