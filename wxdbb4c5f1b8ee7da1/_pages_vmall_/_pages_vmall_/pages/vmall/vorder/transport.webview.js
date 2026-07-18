$gwx22_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_8 || [];
function gz$gwx22_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'mode']],[1,'activity']])
Z([3,'transport-graph'])
Z([3,'transport-item'])
Z([3,'step-name'])
Z([3,'处理订单'])
Z([3,'step-icon'])
Z([3,'step-address'])
Z([a,[3,'transport-item '],[[2,'?:'],[[2,'!='],[[6],[[7],[3,'logisticsDetail']],[3,'state']],[1,3]],[1,'active'],[1,'']]])
Z(z[3])
Z([3,'平台发货'])
Z([a,[3,'step-icon '],[[2,'?:'],[[2,'!='],[[6],[[7],[3,'logisticsDetail']],[3,'state']],[1,3]],[1,'receipt-icon'],[1,'']]])
Z(z[6])
Z([a,z[7][1],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'logisticsDetail']],[3,'state']],[1,3]],[1,'active'],[1,'']]])
Z(z[3])
Z([3,'买家收货'])
Z([a,z[10][1],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'logisticsDetail']],[3,'state']],[1,3]],[1,'receipt-icon'],[1,'']]])
Z(z[6])
Z(z[0])
Z([3,'logistics-id'])
Z([a,[[6],[[7],[3,'logisticsDetail']],[3,'expressCompanyName']],[3,'物流订单号 '],[[6],[[7],[3,'logisticsDetail']],[3,'expressNumber']]])
Z([3,'copyLogisticsId'])
Z([3,'copy'])
Z([[6],[[7],[3,'logisticsDetail']],[3,'expressNumber']])
Z([3,'复制'])
Z([3,'info-container-wrap'])
Z([[2,'==='],[[7],[3,'mode']],[1,'activity']])
Z([3,'info-container'])
Z([a,[3,'快递类型：'],[[2,'||'],[[6],[[7],[3,'logisticsDetail']],[3,'expressCompanyName']],[1,'暂无']],[3,'快递']])
Z([a,[3,'快递单号：'],[[2,'||'],[[6],[[7],[3,'logisticsDetail']],[3,'expressNumber']],[1,'暂无']]])
Z([3,'logistics-detail'])
Z([[6],[[7],[3,'logisticsDetail']],[3,'trackingRecords']])
Z([[7],[3,'index']])
Z([3,'logistics-item'])
Z([3,'progress-icon-area'])
Z([3,'progress-icon'])
Z([3,'progress-line'])
Z([3,'progress-content'])
Z([a,[[6],[[7],[3,'item']],[3,'context']]])
Z([3,'update-time'])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_8=true;
var x=['./pages/vmall/vorder/transport.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_8_1()
var bYL=e_[x[0]].j
var oZL=_v()
_(r,oZL)
if(_oz(z,0,e,s,gg)){oZL.wxVkey=1
var o2L=_n('view')
_rz(z,o2L,'class',1,e,s,gg)
var f3L=_n('view')
_rz(z,f3L,'class',2,e,s,gg)
var c4L=_n('view')
_rz(z,c4L,'class',3,e,s,gg)
var h5L=_oz(z,4,e,s,gg)
_(c4L,h5L)
_(f3L,c4L)
var o6L=_n('view')
_rz(z,o6L,'class',5,e,s,gg)
_(f3L,o6L)
var c7L=_n('view')
_rz(z,c7L,'class',6,e,s,gg)
_(f3L,c7L)
_(o2L,f3L)
var o8L=_n('view')
_rz(z,o8L,'class',7,e,s,gg)
var l9L=_n('view')
_rz(z,l9L,'class',8,e,s,gg)
var a0L=_oz(z,9,e,s,gg)
_(l9L,a0L)
_(o8L,l9L)
var tAM=_n('view')
_rz(z,tAM,'class',10,e,s,gg)
_(o8L,tAM)
var eBM=_n('view')
_rz(z,eBM,'class',11,e,s,gg)
_(o8L,eBM)
_(o2L,o8L)
var bCM=_n('view')
_rz(z,bCM,'class',12,e,s,gg)
var oDM=_n('view')
_rz(z,oDM,'class',13,e,s,gg)
var xEM=_oz(z,14,e,s,gg)
_(oDM,xEM)
_(bCM,oDM)
var oFM=_n('view')
_rz(z,oFM,'class',15,e,s,gg)
_(bCM,oFM)
var fGM=_n('view')
_rz(z,fGM,'class',16,e,s,gg)
_(bCM,fGM)
_(o2L,bCM)
_(oZL,o2L)
}
var x1L=_v()
_(r,x1L)
if(_oz(z,17,e,s,gg)){x1L.wxVkey=1
var cHM=_n('view')
_rz(z,cHM,'class',18,e,s,gg)
var hIM=_oz(z,19,e,s,gg)
_(cHM,hIM)
var oJM=_mz(z,'view',['bindtap',20,'class',1,'data-number',2],[],e,s,gg)
var cKM=_oz(z,23,e,s,gg)
_(oJM,cKM)
_(cHM,oJM)
_(x1L,cHM)
}
var oLM=_n('view')
_rz(z,oLM,'class',24,e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,25,e,s,gg)){lMM.wxVkey=1
var aNM=_n('view')
_rz(z,aNM,'class',26,e,s,gg)
var tOM=_n('view')
var ePM=_oz(z,27,e,s,gg)
_(tOM,ePM)
_(aNM,tOM)
var bQM=_n('view')
var oRM=_oz(z,28,e,s,gg)
_(bQM,oRM)
_(aNM,bQM)
_(lMM,aNM)
}
lMM.wxXCkey=1
_(r,oLM)
var xSM=_n('view')
_rz(z,xSM,'class',29,e,s,gg)
var oTM=_v()
_(xSM,oTM)
var fUM=function(hWM,cVM,oXM,gg){
var oZM=_n('view')
_rz(z,oZM,'class',32,hWM,cVM,gg)
var l1M=_n('view')
_rz(z,l1M,'class',33,hWM,cVM,gg)
var a2M=_n('view')
_rz(z,a2M,'class',34,hWM,cVM,gg)
_(l1M,a2M)
var t3M=_n('view')
_rz(z,t3M,'class',35,hWM,cVM,gg)
_(l1M,t3M)
_(oZM,l1M)
var e4M=_n('view')
_rz(z,e4M,'class',36,hWM,cVM,gg)
var b5M=_oz(z,37,hWM,cVM,gg)
_(e4M,b5M)
var o6M=_n('view')
_rz(z,o6M,'class',38,hWM,cVM,gg)
var x7M=_oz(z,39,hWM,cVM,gg)
_(o6M,x7M)
_(e4M,o6M)
_(oZM,e4M)
_(oXM,oZM)
return oXM
}
oTM.wxXCkey=2
_2z(z,30,fUM,e,s,gg,oTM,'item','index','{{index}}')
_(r,xSM)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[1],e_,x[0],e,s,r,gg);
oZL.wxXCkey=1
x1L.wxXCkey=1
bYL.pop()
bYL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1],x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vorder/transport.wxml'] = [$gwx22_XC_8, './pages/vmall/vorder/transport.wxml'];else __wxAppCode__['pages/vmall/vorder/transport.wxml'] = $gwx22_XC_8( './pages/vmall/vorder/transport.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/vmall/vorder/transport.wxss'] = setCssToHead([".",[1],"transport-graph{background:#f03d37;color:#fff;display:-webkit-flex;display:flex;height:",[0,230],";-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"transport-graph .",[1],"transport-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-top:",[0,20],"}\n.",[1],"transport-graph .",[1],"transport-item:first-of-type{-webkit-align-items:flex-start;align-items:flex-start;margin-left:",[0,41],"}\n.",[1],"transport-graph .",[1],"transport-item:first-of-type .",[1],"step-icon{left:",[0,18],"}\n.",[1],"transport-graph .",[1],"transport-item:last-of-type{-webkit-align-items:flex-end;align-items:flex-end;margin-right:",[0,28],"}\n.",[1],"transport-graph .",[1],"transport-item:last-of-type .",[1],"step-icon{left:",[0,-40],"}\n.",[1],"transport-graph .",[1],"transport-item .",[1],"step-name{font-size:",[0,22],";height:",[0,36],";letter-spacing:0;line-height:",[0,36],"}\n.",[1],"transport-graph .",[1],"transport-item .",[1],"step-icon{background:#f3645f;border:",[0,6]," solid #f03d37;border-radius:",[0,24],";height:",[0,12],";margin-bottom:",[0,19],";margin-top:",[0,16],";position:relative;width:",[0,12],"}\n.",[1],"transport-graph .",[1],"transport-item .",[1],"receipt-icon{background:#fff}\n.",[1],"transport-graph .",[1],"transport-item .",[1],"step-icon::after{background:#f3645f;content:\x22 \x22;height:",[0,6],";left:",[0,18],";margin-top:",[0,3],";position:absolute;width:",[0,287],"}\n.",[1],"transport-graph .",[1],"transport-item .",[1],"step-address{font-size:",[0,26],";height:",[0,24],";letter-spacing:0;line-height:",[0,24],"}\n.",[1],"transport-graph .",[1],"transport-item.",[1],"active .",[1],"step-name{background:#fff;border-radius:",[0,15],";color:#f03d37;padding:0 ",[0,10],";position:relative}\n.",[1],"transport-graph .",[1],"transport-item.",[1],"active .",[1],"step-name::after{background:#fff;content:\x22 \x22;height:",[0,12],";left:50%;position:absolute;top:",[0,30],";-webkit-transform:translate(-50%) rotate(45deg);transform:translate(-50%) rotate(45deg);width:",[0,12],"}\n.",[1],"transport-graph .",[1],"transport-item:last-child .",[1],"step-icon::after{display:none}\n.",[1],"logistics-id{background:#fff;display:-webkit-flex;display:flex;line-height:",[0,88],";margin-bottom:",[0,10],";padding:0 ",[0,24],"}\n.",[1],"logistics-id .",[1],"copy{color:#4e759e;-webkit-flex:1;flex:1;font-size:",[0,28],";text-align:right}\n.",[1],"info-container{border-bottom:.5px solid #ebebeb;color:#333;font-size:",[0,28],";line-height:",[0,52],";margin:0 ",[0,30],";padding:",[0,36]," 0}\n.",[1],"info-container-wrap{background-color:#fff}\n.",[1],"logistics-detail{background:#fff;color:#ccc;padding:",[0,54]," ",[0,36]," ",[0,80],"}\n.",[1],"logistics-detail .",[1],"logistics-item{-webkit-align-items:stretch;align-items:stretch;display:-webkit-flex;display:flex}\n.",[1],"logistics-detail .",[1],"logistics-item:first-child{margin-top:0}\n.",[1],"logistics-detail .",[1],"logistics-item:last-child .",[1],"progress-icon::after{display:none}\n.",[1],"logistics-detail .",[1],"logistics-item .",[1],"progress-icon-area{margin-right:",[0,31],";position:relative;width:",[0,24],"}\n.",[1],"logistics-detail .",[1],"logistics-item .",[1],"progress-icon-area .",[1],"progress-line{background:#f3f3f3;height:100%;margin:0 auto;width:",[0,6],"}\n.",[1],"logistics-detail .",[1],"logistics-item .",[1],"progress-icon-area .",[1],"progress-icon{background:#f3f3f3;border:",[0,6]," solid #fff;border-radius:",[0,24],";height:",[0,12],";width:",[0,12],"}\n.",[1],"logistics-detail .",[1],"logistics-item .",[1],"progress-content{max-width:90%;padding-bottom:",[0,72],"}\n.",[1],"logistics-detail .",[1],"logistics-item .",[1],"update-time{font-size:",[0,26],";line-height:",[0,26],";margin-top:",[0,22],"}\n.",[1],"logistics-detail .",[1],"logistics-item:first-child{color:#333}\n.",[1],"logistics-detail .",[1],"logistics-item:first-child .",[1],"update-time{color:#999}\n.",[1],"logistics-detail .",[1],"logistics-item:first-child .",[1],"progress-icon{background:#f03d37;border:",[0,6]," solid #ffe0e0}\n.",[1],"logistics-detail .",[1],"logistics-item:last-child .",[1],"progress-content{padding-bottom:0}\n",],undefined,{path:"./pages/vmall/vorder/transport.wxss"});
}