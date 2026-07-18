$gwx42_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_38 || [];
function gz$gwx42_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cloudOrderDetailBottomModal'])
Z([1,false])
Z([3,'doNothing'])
Z([3,'ticket-dialog'])
Z([3,'body'])
Z([3,'dialog-content'])
Z([3,'closeSelect'])
Z([3,'close-icon'])
Z([[7],[3,'closeIcon']])
Z([3,'title'])
Z([a,[[2,'||'],[[7],[3,'title']],[1,'']]])
Z([a,[3,'tips '],[[2,'&&'],[[7],[3,'isFailType']],[1,'fail-color']]])
Z([a,[[7],[3,'titleDesc']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'list']]],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'viewReport'])
Z([3,'ticket-list'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[16])
Z([3,'cinema-item-card'])
Z([3,'cinema-info'])
Z([3,'cinema-name'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'cinemaName']],[1,'']]])
Z([a,[3,'ticket-info '],z[11][2]])
Z([3,'small-num'])
Z([a,[[6],[[7],[3,'item']],[3,'ticketCount']]])
Z([3,'张票/'])
Z([3,'big-num'])
Z([a,[[6],[[7],[3,'item']],[3,'ticketAmount']]])
Z([3,'元'])
Z([3,'cinema-time'])
Z([a,[[6],[[7],[3,'item']],[3,'showTimeDesc']]])
Z([[7],[3,'isFailType']])
Z([3,'hall-seat-info'])
Z([3,'hall-name'])
Z([a,[[6],[[7],[3,'item']],[3,'versionDesc']]])
Z([3,'seat'])
Z([[6],[[7],[3,'item']],[3,'resSeatList']])
Z(z[16])
Z([3,'seat-info'])
Z([3,'row'])
Z([a,[[6],[[7],[3,'seat']],[3,'rowName']]])
Z([a,[[6],[[7],[3,'seat']],[3,'columnsName']]])
Z([3,'status-wrapper'])
Z([[7],[3,'loading']])
Z([3,'loading-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/89947d5fe47fe7d216f1fba7f8552f22.png'])
Z([3,'error-wrapper'])
Z([3,'err-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/09019256c3d6e5a737c31b79ff3a0d16.png'])
Z([3,'err-message'])
Z([3,'网络异常，请稍后重试'])
Z([3,'doRefresh'])
Z([3,'refresh-wrapper'])
Z([3,'icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/0a6f7100de773d6d261baffb9ab89ca0.png'])
Z([3,'desc'])
Z([3,'点击刷新'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_38=true;
var x=['./pages/xuanfa/component/ticket-dialog/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_38_1()
var xGBC=_mz(z,'bottomModal',['id',0,'isListenerTouch',1],[],e,s,gg)
var oHBC=_mz(z,'view',['catch:touchmove',2,'class',1,'slot',2],[],e,s,gg)
var fIBC=_n('view')
_rz(z,fIBC,'class',5,e,s,gg)
var hKBC=_mz(z,'image',['bind:tap',6,'class',1,'src',2],[],e,s,gg)
_(fIBC,hKBC)
var oLBC=_n('view')
_rz(z,oLBC,'class',9,e,s,gg)
var cMBC=_oz(z,10,e,s,gg)
_(oLBC,cMBC)
_(fIBC,oLBC)
var oNBC=_n('view')
_rz(z,oNBC,'class',11,e,s,gg)
var lOBC=_oz(z,12,e,s,gg)
_(oNBC,lOBC)
_(fIBC,oNBC)
var cJBC=_v()
_(fIBC,cJBC)
if(_oz(z,13,e,s,gg)){cJBC.wxVkey=1
var aPBC=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',14,'class',1],[],e,s,gg)
var tQBC=_v()
_(aPBC,tQBC)
var eRBC=function(oTBC,bSBC,xUBC,gg){
var fWBC=_n('view')
_rz(z,fWBC,'class',20,oTBC,bSBC,gg)
var hYBC=_n('view')
_rz(z,hYBC,'class',21,oTBC,bSBC,gg)
var oZBC=_n('view')
_rz(z,oZBC,'class',22,oTBC,bSBC,gg)
var c1BC=_oz(z,23,oTBC,bSBC,gg)
_(oZBC,c1BC)
_(hYBC,oZBC)
var o2BC=_n('view')
_rz(z,o2BC,'class',24,oTBC,bSBC,gg)
var l3BC=_n('text')
_rz(z,l3BC,'class',25,oTBC,bSBC,gg)
var a4BC=_oz(z,26,oTBC,bSBC,gg)
_(l3BC,a4BC)
_(o2BC,l3BC)
var t5BC=_oz(z,27,oTBC,bSBC,gg)
_(o2BC,t5BC)
var e6BC=_n('text')
_rz(z,e6BC,'class',28,oTBC,bSBC,gg)
var b7BC=_oz(z,29,oTBC,bSBC,gg)
_(e6BC,b7BC)
_(o2BC,e6BC)
var o8BC=_oz(z,30,oTBC,bSBC,gg)
_(o2BC,o8BC)
_(hYBC,o2BC)
_(fWBC,hYBC)
var x9BC=_n('view')
_rz(z,x9BC,'class',31,oTBC,bSBC,gg)
var o0BC=_oz(z,32,oTBC,bSBC,gg)
_(x9BC,o0BC)
_(fWBC,x9BC)
var cXBC=_v()
_(fWBC,cXBC)
if(_oz(z,33,oTBC,bSBC,gg)){cXBC.wxVkey=1
var fACC=_n('view')
_rz(z,fACC,'class',34,oTBC,bSBC,gg)
var cBCC=_n('view')
_rz(z,cBCC,'class',35,oTBC,bSBC,gg)
var hCCC=_oz(z,36,oTBC,bSBC,gg)
_(cBCC,hCCC)
_(fACC,cBCC)
var oDCC=_v()
_(fACC,oDCC)
var cECC=function(lGCC,oFCC,aHCC,gg){
var eJCC=_n('view')
_rz(z,eJCC,'class',40,lGCC,oFCC,gg)
var bKCC=_n('view')
_rz(z,bKCC,'class',41,lGCC,oFCC,gg)
var oLCC=_oz(z,42,lGCC,oFCC,gg)
_(bKCC,oLCC)
_(eJCC,bKCC)
var xMCC=_n('text')
var oNCC=_oz(z,43,lGCC,oFCC,gg)
_(xMCC,oNCC)
_(eJCC,xMCC)
_(aHCC,eJCC)
return aHCC
}
oDCC.wxXCkey=2
_2z(z,38,cECC,oTBC,bSBC,gg,oDCC,'seat','index','index')
_(cXBC,fACC)
}
cXBC.wxXCkey=1
_(xUBC,fWBC)
return xUBC
}
tQBC.wxXCkey=2
_2z(z,18,eRBC,e,s,gg,tQBC,'item','index','index')
_(cJBC,aPBC)
}
else{cJBC.wxVkey=2
var fOCC=_n('view')
_rz(z,fOCC,'class',44,e,s,gg)
var cPCC=_v()
_(fOCC,cPCC)
if(_oz(z,45,e,s,gg)){cPCC.wxVkey=1
var hQCC=_mz(z,'image',['class',46,'src',1],[],e,s,gg)
_(cPCC,hQCC)
}
else{cPCC.wxVkey=2
var oRCC=_n('view')
_rz(z,oRCC,'class',48,e,s,gg)
var cSCC=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(oRCC,cSCC)
var oTCC=_n('view')
_rz(z,oTCC,'class',51,e,s,gg)
var lUCC=_oz(z,52,e,s,gg)
_(oTCC,lUCC)
_(oRCC,oTCC)
var aVCC=_mz(z,'view',['bind:tap',53,'class',1],[],e,s,gg)
var tWCC=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(aVCC,tWCC)
var eXCC=_n('view')
_rz(z,eXCC,'class',57,e,s,gg)
var bYCC=_oz(z,58,e,s,gg)
_(eXCC,bYCC)
_(aVCC,eXCC)
_(oRCC,aVCC)
_(cPCC,oRCC)
}
cPCC.wxXCkey=1
_(cJBC,fOCC)
}
cJBC.wxXCkey=1
_(oHBC,fIBC)
_(xGBC,oHBC)
_(r,xGBC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/component/ticket-dialog/_index.wxml'] = [$gwx42_XC_38, './pages/xuanfa/component/ticket-dialog/_index.wxml'];else __wxAppCode__['pages/xuanfa/component/ticket-dialog/_index.wxml'] = $gwx42_XC_38( './pages/xuanfa/component/ticket-dialog/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/xuanfa/component/ticket-dialog/_index.wxss'] = setCssToHead([".",[1],"ticket-dialog{-webkit-overflow-scrolling:touch;background:#fff;border-radius:",[0,30]," ",[0,30]," 0 0;max-height:90vh;min-height:30vh;padding:",[0,40]," ",[0,30]," calc(env(safe-area-inset-bottom) + ",[0,60],")}\n.",[1],"ticket-dialog .",[1],"text-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"title{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,36],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"close-icon{height:",[0,30],";position:absolute;right:",[0,30],";width:",[0,30],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"tips{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,26],";padding-top:",[0,18],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"fail-color{color:#ff9400!important}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"ticket-list{margin-top:",[0,30],";max-height:75vh}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card{background:#fff;border-bottom:",[0,1]," solid #eee;padding:",[0,30]," 0}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card:last-child{margin-bottom:",[0,40],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"cinema-info{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"cinema-name{color:#222;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;line-height:",[0,38],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,430],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"ticket-info{color:#222;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,30],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"big-num{font-family:MaoYanHeiTi-Regular;font-size:",[0,30],";font-weight:400;line-height:",[0,38],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"small-num{font-family:MaoYanHeiTi-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,30],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"cinema-time{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,32],";margin-top:",[0,10],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"hall-seat-info{background-image:linear-gradient(91deg,#f2f2f2,#fff 99%);border-radius:",[0,12],";margin-top:",[0,20],";padding:",[0,24],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"hall-name{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,36],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"seat-info{-webkit-align-items:baseline;align-items:baseline;color:#222;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,32],";margin-top:",[0,12],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"cinema-item-card .",[1],"row{border:",[0,1]," solid #999;border-radius:",[0,8],";height:",[0,32],";margin-right:",[0,12],";max-width:-webkit-max-content;max-width:max-content;min-width:-webkit-max-content;min-width:max-content;padding:0 ",[0,8],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;min-height:",[0,420],";width:100%}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"loading-icon{-webkit-animation:spin 1s linear infinite;animation:spin 1s linear infinite;height:",[0,64],";width:",[0,64],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"error-wrapper{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"error-wrapper .",[1],"err-icon{height:",[0,200],";margin-bottom:",[0,20],";width:",[0,200],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"error-wrapper .",[1],"err-message{color:#777;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,37],";text-align:center}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"error-wrapper .",[1],"refresh-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;padding-top:",[0,15],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"error-wrapper .",[1],"refresh-wrapper .",[1],"icon{height:",[0,25],";width:",[0,25],"}\n.",[1],"ticket-dialog .",[1],"dialog-content .",[1],"status-wrapper .",[1],"error-wrapper .",[1],"refresh-wrapper .",[1],"desc{color:#eb0029;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,37],";margin-left:",[0,8],";text-align:center}\n",],undefined,{path:"./pages/xuanfa/component/ticket-dialog/_index.wxss"});
}