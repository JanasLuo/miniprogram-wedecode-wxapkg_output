$gwx97_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_62 || [];
function gz$gwx97_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'&&'],[[2,'&&'],[[7],[3,'isPayFirst']],[[7],[3,'hasStudentTicket']]],[[7],[3,'studentHighPriceTip']]],[1,'submit-area-wrapper submit-area-wrapper-tips'],[1,'submit-area-wrapper']])
Z([3,'handleModalMaskTap'])
Z([3,'noop'])
Z([3,'detail-modal'])
Z([[2,'!'],[[7],[3,'isShowDetail']]])
Z([3,'mask'])
Z([a,[3,'detail-list '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'show'],[1,'']]])
Z([[7],[3,'payDetail']])
Z([3,'label'])
Z([3,'detail-item'])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'student-tips'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'isPayFirst']]],[[2,'!'],[[7],[3,'hasStudentTicket']]]],[[2,'!'],[[7],[3,'studentHighPriceTip']]]])
Z([a,[3,' '],[[7],[3,'studentHighPriceTip']],[3,' ']])
Z([3,'submit-area'])
Z([3,'handleSubmit'])
Z([3,'submit-btn'])
Z([[7],[3,'isPayFirst']])
Z([3,'primary'])
Z([3,' 开始抢票 '])
Z([3,'submit-pay'])
Z([[2,'!'],[[7],[3,'isPayFirst']]])
Z([3,'price'])
Z([3,'¥'])
Z([3,'num'])
Z([a,[[7],[3,'payPrice']]])
Z([3,'voucher'])
Z([[2,'!'],[[7],[3,'voucherPrice']]])
Z([a,[3,'已优惠：¥'],[[7],[3,'voucherPrice']]])
Z([3,'toggleDetail'])
Z([a,[3,'toggle-detail arrow '],[[2,'?:'],[[7],[3,'isShowDetail']],[1,'down'],[1,'up']]])
Z([[2,'!'],[[7],[3,'hasTicket']]])
Z([3,'明细'])
Z(z[16])
Z(z[17])
Z([3,'submit'])
Z(z[19])
Z([3,'提交订单'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_62=true;
var x=['./train/pages/grab-submit/components/submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_62_1()
var cZOB=_n('view')
_rz(z,cZOB,'class',0,e,s,gg)
var h1OB=_mz(z,'view',['bind:tap',1,'catch:touchmove',1,'class',2,'hidden',3],[],e,s,gg)
var o2OB=_n('view')
_rz(z,o2OB,'class',5,e,s,gg)
_(h1OB,o2OB)
var c3OB=_n('view')
_rz(z,c3OB,'class',6,e,s,gg)
var o4OB=_v()
_(c3OB,o4OB)
var l5OB=function(t7OB,a6OB,e8OB,gg){
var o0OB=_n('view')
_rz(z,o0OB,'class',9,t7OB,a6OB,gg)
var xAPB=_n('view')
var oBPB=_oz(z,10,t7OB,a6OB,gg)
_(xAPB,oBPB)
_(o0OB,xAPB)
var fCPB=_n('view')
var cDPB=_oz(z,11,t7OB,a6OB,gg)
_(fCPB,cDPB)
_(o0OB,fCPB)
_(e8OB,o0OB)
return e8OB
}
o4OB.wxXCkey=2
_2z(z,7,l5OB,e,s,gg,o4OB,'item','index','label')
_(h1OB,c3OB)
_(cZOB,h1OB)
var hEPB=_mz(z,'view',['class',12,'hidden',1],[],e,s,gg)
var oFPB=_oz(z,14,e,s,gg)
_(hEPB,oFPB)
_(cZOB,hEPB)
var cGPB=_n('view')
_rz(z,cGPB,'class',15,e,s,gg)
var oHPB=_mz(z,'button',['bindtap',16,'class',1,'hidden',2,'type',3],[],e,s,gg)
var lIPB=_oz(z,20,e,s,gg)
_(oHPB,lIPB)
_(cGPB,oHPB)
var aJPB=_mz(z,'view',['class',21,'hidden',1],[],e,s,gg)
var tKPB=_n('view')
_rz(z,tKPB,'class',23,e,s,gg)
var eLPB=_n('view')
var bMPB=_n('text')
var oNPB=_oz(z,24,e,s,gg)
_(bMPB,oNPB)
_(eLPB,bMPB)
var xOPB=_n('text')
_rz(z,xOPB,'class',25,e,s,gg)
var oPPB=_oz(z,26,e,s,gg)
_(xOPB,oPPB)
_(eLPB,xOPB)
_(tKPB,eLPB)
var fQPB=_mz(z,'view',['class',27,'hidden',1],[],e,s,gg)
var cRPB=_oz(z,29,e,s,gg)
_(fQPB,cRPB)
_(tKPB,fQPB)
_(aJPB,tKPB)
var hSPB=_mz(z,'view',['bind:tap',30,'class',1,'hidden',2],[],e,s,gg)
var oTPB=_oz(z,33,e,s,gg)
_(hSPB,oTPB)
_(aJPB,hSPB)
var cUPB=_mz(z,'form',['reportSubmit',-1,'bindsubmit',34],[],e,s,gg)
var oVPB=_mz(z,'button',['class',35,'formType',1,'type',2],[],e,s,gg)
var lWPB=_oz(z,38,e,s,gg)
_(oVPB,lWPB)
_(cUPB,oVPB)
_(aJPB,cUPB)
_(cGPB,aJPB)
_(cZOB,cGPB)
_(r,cZOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/components/submit/index.wxml'] = [$gwx97_XC_62, './train/pages/grab-submit/components/submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/components/submit/index.wxml'] = $gwx97_XC_62( './train/pages/grab-submit/components/submit/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/components/submit/index.wxss'] = setCssToHead([".",[1],"submit-area-wrapper{background:#fff;height:calc(env(safe-area-inset-bottom) / 2 + ",[0,122],");height:calc(constant(safe-area-inset-bottom) / 2 + ",[0,122],");position:relative}\n.",[1],"submit-area-wrapper-tips{height:calc(env(safe-area-inset-bottom) / 2 + ",[0,182],");height:calc(constant(safe-area-inset-bottom) / 2 + ",[0,182],")}\n.",[1],"student-tips{align-items:center;background-color:#fff8d9;color:#8e3c12;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;height:",[0,60],";justify-content:flex-start;padding-left:",[0,24],";width:100%}\n.",[1],"submit-area{box-sizing:border-box;height:",[0,122],";padding:",[0,16]," ",[0,20],";position:relative}\n.",[1],"submit-area::before{border-top:1px solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n.",[1],"submit-btn{background:linear-gradient(90deg,#ffa333,#ff8f36);border-radius:",[0,6],";color:#fff;font-size:",[0,34],";height:",[0,90],";letter-spacing:0;line-height:",[0,90],";width:100%}\n.",[1],"submit-pay{align-items:center;display:flex;width:100%}\n.",[1],"submit-pay \x3e .",[1],"price{color:#ff6838;flex:1;font-size:",[0,30],";padding-right:",[0,24],";vertical-align:text-bottom}\n.",[1],"submit-pay \x3e .",[1],"price .",[1],"num{font-size:",[0,54],"}\n.",[1],"submit-pay \x3e .",[1],"price \x3e .",[1],"voucher{color:#999;font-size:",[0,24],";letter-spacing:0}\n.",[1],"submit-pay \x3e .",[1],"toggle-detail{color:#999;font-size:",[0,24],"}\n.",[1],"submit-pay .",[1],"submit-btn{margin-left:",[0,24],";width:",[0,262],"}\n.",[1],"submit-area-wrapper .",[1],"arrow{padding-right:",[0,30],";position:relative}\n.",[1],"submit-area-wrapper .",[1],"arrow::before{border-bottom:",[0,2]," solid #b2b2b2;border-right:",[0,2]," solid #b2b2b2;content:\x22\x22;display:block;height:",[0,12],";position:absolute;right:",[0,6],";top:50%;transform-origin:75% 75%;transition-duration:.3s;width:",[0,12],"}\n.",[1],"submit-area-wrapper .",[1],"arrow.",[1],"up::before{transform:translateY(-75%) rotate(-135deg)}\n.",[1],"submit-area-wrapper .",[1],"arrow.",[1],"down::before{transform:translateY(-75%) rotate(45deg)}\n.",[1],"submit-area-wrapper .",[1],"detail-modal{-webkit-overflow-scrolling:touch;bottom:calc(env(safe-area-inset-bottom) / 2 + ",[0,122],");bottom:calc(constant(safe-area-inset-bottom) / 2 + ",[0,122],");left:0;overflow:hidden;position:fixed;right:0;top:0;z-index:1234}\n.",[1],"submit-area-wrapper .",[1],"detail-modal \x3e .",[1],"mask{background:rgba(0,0,0,.6);bottom:0;left:0;position:absolute;right:0;top:0;z-index:0}\n.",[1],"submit-area-wrapper .",[1],"detail-list{background-color:#fff;box-sizing:border-box;left:0;padding-left:",[0,24],";position:absolute;top:100%;transition:transform .3s;width:100%;z-index:1}\n.",[1],"submit-area-wrapper .",[1],"detail-list.",[1],"show{transform:translate3d(0,-100%,0)}\n.",[1],"submit-area-wrapper .",[1],"detail-item{align-items:center;box-sizing:border-box;display:flex;height:",[0,92],";justify-content:space-between;line-height:",[0,92],";padding-right:",[0,24],";position:relative;width:100%}\n.",[1],"submit-area-wrapper .",[1],"detail-item + .",[1],"detail-item::before{border-top:1px solid #e6e6e6;content:\x22\x22;left:0;position:absolute;top:0;transform:scaleY(.5) translateZ(0);transform-origin:left top;width:100%}\n",],undefined,{path:"./train/pages/grab-submit/components/submit/index.wxss"});
}