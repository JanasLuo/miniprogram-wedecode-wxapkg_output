var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['packages/async-usecenter/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-usecenter/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-usecenter/components/external-sku/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/components/feature-sku/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-usecenter/components/recommend-goods/index.json'] = {"component":true,"usingComponents":{"a":"../recommend/index","_":"../../../../components/_/index"}};
		__wxAppCode__['packages/async-usecenter/components/recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/tag/index","_":"../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-usecenter/components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../showcase/title/index","b":"../../../async-minor/components/showcase/captain-components/recommend/index","c":"../../../async-main/components/feature-sku/index","d":"./components/ump-tags/index","e":"../../../async-minor/components/showcase/captain-components/list/index","_":"../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true},"componentPlaceholder":{"b":"_","c":"_","e":"_"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.json'] = {"component":true,"usingComponents":{"a":"../search/index","b":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/captain-components/search/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/goods/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/index","b":"/packages/async-minor/components/showcase/captain-components/goods/components/goods-item-tag-info/index","c":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-extra/index","d":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/goods-item-price/index","e":"/packages/async-minor/components/showcase/captain-components/list/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_","b":"_","c":"_","d":"_","e":"_"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../common/components/theme-view/index","b":"/packages/async-minor/components/showcase/captain-components/goods-layout/components/buy-button/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/period-buy/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/goods-layout/index","b":"./components/goods-item-price/index","c":"./components/goods-item-tag-info/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/search/index.json'] = {"component":true,"usingComponents":{"a":"../captain-components/goods-search/index","_":"../../../../../components/_/index"}};
		__wxAppCode__['packages/async-usecenter/components/showcase/title/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-minor/components/showcase/captain-components/navigator/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		__wxAppCode__['packages/async-usecenter/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx60 || [];
__WXML_GLOBAL__.ops_set.$gwx60=z;
__WXML_GLOBAL__.ops_init.$gwx60=true;
var nv_require=function(){var nnm={"p_./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs");
f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/async-usecenter/@vant/weapp/dist/tag/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx60();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("packages/async-usecenter/c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";exports.ids=[34],exports.modules={"3DRa":function(e,t,r){t.__esModule=!0;var a=function(e){return"[object Object]"===Object.prototype.toString.call(e)},i=function(e){return"[object Array]"===Object.prototype.toString.call(e)};t.mapKeysToCamelCase=function e(t){if(null===t)return null;if(t!=t)return NaN;if(a(t)){var r={};for(var o in t){var l=o.replace(/\_+[a-zA-Z0-9]/g,function(e,t){return t?e.substr(-1).toUpperCase():e}),n=t[o];r[l]=e(n)}return r}if(i(t)){var s=[];return t.forEach(function(t,r){return s[r]=e(t)}),s}return t};t.isUndefined=function(e){return"[object Undefined]"===Object.prototype.toString.call(e)},t.isObject=a,t.isArray=i,t.isNumber=function(e){return"[object Number]"===Object.prototype.toString.call(e)},t.isString=function(e){return"[object String]"===Object.prototype.toString.call(e)};t.defaultConverter=function(e){return e}},"7QrE":function(e,t,r){t.__esModule=!0;var a=r("3DRa");t.default=function(e){var t=e.type,r=e.goods,i=e.size,o=e.buy_btn_type,l=e.show_buy_btn,n=e.show_title,s=e.show_desc,c=e.hide_goods_end,p=e.show_all,d=e.is_preview,g=void 0!==d&&d,u=e.image_fill_style,f=void 0===u?"2":u,m=e.ratio,h=void 0===m?"1,1":m,b=r.map(function(e){return(0,a.mapKeysToCamelCase)(e)}),v=e.source||e.goods_source;return{type:t,isPreview:g,ratio:h,goodsList:b,size:+i,buyBtnType:+o,showTitle:+n,showBuyBtn:+l,showDesc:+s,hideGoodsEnd:+c,isShowViewMore:!!+p&&0==+v,imageFillStyle:+f}}},"94rf":function(e,t,r){r.d(t,"a",function(){return l});var a=r("Fcif"),i=r("jA1y"),o=r("vKc2"),l=e=>{var{intelligentSortConfig:t={},templateId:r,showSoltOutDisplay:l}=e;return t.showIntelligentSort!==o.d.SHOW_INTELLIGENT_SORT.OPEN&&l!==o.k.OPEN||+e.goodsFrom!==o.b.GOODS?(1658===r&&(e.needCustomerDiscount=!0),delete e.templateId,delete e.intelligentSortConfig,delete e.allGoodsIds,delete e.showSoltOutDisplay,function(e){return Object(i.c)({path:"/wscshop/showcase/goodsList.json",data:Object(a.a)({},e,{isShowPeriod:1})})}(e)):(e.intelligentSortConfig=JSON.stringify(e.intelligentSortConfig),void 0===l&&delete e.showSoltOutDisplay,function(e){return Object(i.c)({path:"/wscshop/showcase/intelligentSortGoodsList.json",data:Object(a.a)({},e,{isShowPeriod:1})})}(e))}},AxDv:function(e,t,r){r.d(t,"b",function(){return a}),r.d(t,"a",function(){return i});var a={p:"margin: 0 0 1em;",div:"margin: 0; padding: 0;",h1:"font-size: 2em; margin: .67em 0; font-weight: bolder;",h2:"font-size: 18px; line-height: 22px; font-weight: bolder;",h3:"font-size: 15px; line-height: 18px; font-weight: bolder;",h4:"font-size: 15px;",h5:"font-size: 15px;",i:"font-style: italic;",cite:"font-style: italic;",em:"font-style: italic;",var:"font-style: italic;",address:"font-style: italic;",pre:"font-family: monospace; white-space: pre;",tt:"font-family: monospace;",code:"font-family: monospace; display: inline; background:#f5f5f5;",kbd:"font-family: monospace;",samp:"font-family: monospace;",big:"font-size: 1.17em;",small:"font-size: .83em;",sub:"font-size: .83em; vertical-align: sub;",sup:"font-size: .83em; vertical-align: super;",s:"text-decoration: line-through; display: inline;",strike:"text-decoration: line-through;",del:"text-decoration: line-through; display: inline;",strong:"display: inilne;",a:"color: deepskyblue; word-break: break-all; overflow: auto;",video:"text-align: center; margin: 10px 0;",img:"overflow: hidden; vertical-align: bottom; max-width: 100% !important; height: auto;",blockquote:"margin: 0 0 18px; padding: 0 0 0 15px; font-family:Courier, Calibri,\"宋体\"; border-left: 5px solid #eee;",ul:"margin: 20rpx 10rpx;",ol:"margin: 20rpx 10rpx;",li:"align-items: baseline; margin: 10rpx 0;",u:"text-decoration: underline;",hide:"display: none;",tr:"display: table-row;",th:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all; background:#f0f0f0;",td:"display: table-cell; vertical-align: middle; padding:5px 10px; font-size:28rpx; border:1px solid #ddd; word-break: break-all;",figure:"overflow: hidden;",table:"table-layout: fixed; border-collapse: collapse; width: auto !important; display: table; margin: 0 auto; margin-bottom: 10px;",tbody:"display: table-row-group;"},i={section:"div",header:"div",footer:"div",article:"div",nav:"div",figure:"div",figcaption:"div",detail:"div",hgroup:"div",summary:"div",aside:"div",inherit:"div"}},HTrZ:function(e,t,r){r.d(t,"a",function(){return i});var a=r("jA1y"),i=e=>Object(a.c)({path:"/wscshop/ump/periodBuy/periodBuyList.json",data:e})},KLQK:function(e,t,r){r.d(t,"a",function(){return w});var a=r("a1Mm");var i={strDiscode:function(e){return e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&Alpha;/g,"Α")).replace(/&Beta;/g,"Β")).replace(/&Gamma;/g,"Γ")).replace(/&Delta;/g,"Δ")).replace(/&Epsilon;/g,"Ε")).replace(/&Zeta;/g,"Ζ")).replace(/&Eta;/g,"Η")).replace(/&Theta;/g,"Θ")).replace(/&Iota;/g,"Ι")).replace(/&Kappa;/g,"Κ")).replace(/&Lambda;/g,"Λ")).replace(/&Mu;/g,"Μ")).replace(/&Nu;/g,"Ν")).replace(/&Xi;/g,"Ν")).replace(/&Omicron;/g,"Ο")).replace(/&Pi;/g,"Π")).replace(/&Rho;/g,"Ρ")).replace(/&Sigma;/g,"Σ")).replace(/&Tau;/g,"Τ")).replace(/&Upsilon;/g,"Υ")).replace(/&Phi;/g,"Φ")).replace(/&Chi;/g,"Χ")).replace(/&Psi;/g,"Ψ")).replace(/&Omega;/g,"Ω")).replace(/&alpha;/g,"α")).replace(/&beta;/g,"β")).replace(/&gamma;/g,"γ")).replace(/&delta;/g,"δ")).replace(/&epsilon;/g,"ε")).replace(/&zeta;/g,"ζ")).replace(/&eta;/g,"η")).replace(/&theta;/g,"θ")).replace(/&iota;/g,"ι")).replace(/&kappa;/g,"κ")).replace(/&lambda;/g,"λ")).replace(/&mu;/g,"μ")).replace(/&nu;/g,"ν")).replace(/&xi;/g,"ξ")).replace(/&omicron;/g,"ο")).replace(/&pi;/g,"π")).replace(/&rho;/g,"ρ")).replace(/&sigmaf;/g,"ς")).replace(/&sigma;/g,"σ")).replace(/&tau;/g,"τ")).replace(/&upsilon;/g,"υ")).replace(/&phi;/g,"φ")).replace(/&chi;/g,"χ")).replace(/&psi;/g,"ψ")).replace(/&omega;/g,"ω")).replace(/&thetasym;/g,"ϑ")).replace(/&upsih;/g,"ϒ")).replace(/&piv;/g,"ϖ")).replace(/&middot;/g,"·")}(e=function(e){return e=(e=(e=e.replace(/\r\n/g,"")).replace(/\n/g,"")).replace(/code/g,"wxxxcode-style")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&OElig;/g,"Œ")).replace(/&oelig;/g,"œ")).replace(/&Scaron;/g,"Š")).replace(/&scaron;/g,"š")).replace(/&Yuml;/g,"Ÿ")).replace(/&fnof;/g,"ƒ")).replace(/&circ;/g,"ˆ")).replace(/&tilde;/g,"˜")).replace(/&ensp;/g,"")).replace(/&emsp;/g,"")).replace(/&thinsp;/g,"")).replace(/&zwnj;/g,"")).replace(/&zwj;/g,"")).replace(/&lrm;/g,"")).replace(/&rlm;/g,"")).replace(/&ndash;/g,"–")).replace(/&mdash;/g,"—")).replace(/&lsquo;/g,"‘")).replace(/&rsquo;/g,"’")).replace(/&sbquo;/g,"‚")).replace(/&ldquo;/g,"“")).replace(/&rdquo;/g,"”")).replace(/&bdquo;/g,"„")).replace(/&dagger;/g,"†")).replace(/&Dagger;/g,"‡")).replace(/&bull;/g,"•")).replace(/&hellip;/g,"…")).replace(/&permil;/g,"‰")).replace(/&prime;/g,"′")).replace(/&Prime;/g,"″")).replace(/&lsaquo;/g,"‹")).replace(/&rsaquo;/g,"›")).replace(/&oline;/g,"‾")).replace(/&euro;/g,"€")).replace(/&trade;/g,"™")).replace(/&larr;/g,"←")).replace(/&uarr;/g,"↑")).replace(/&rarr;/g,"→")).replace(/&darr;/g,"↓")).replace(/&harr;/g,"↔")).replace(/&crarr;/g,"↵")).replace(/&lceil;/g,"⌈")).replace(/&rceil;/g,"⌉")).replace(/&lfloor;/g,"⌊")).replace(/&rfloor;/g,"⌋")).replace(/&loz;/g,"◊")).replace(/&spades;/g,"♠")).replace(/&clubs;/g,"♣")).replace(/&hearts;/g,"♥")).replace(/&diams;/g,"♦")).replace(/&#39;/g,"'")}(e=function(e){return e=(e=(e=(e=(e=(e=e.replace(/&nbsp;/g," ")).replace(/&quot;/g,"'")).replace(/&amp;/g,"&")).replace(/&lt;/g,"<")).replace(/&gt;/g,">")).replace(/&#8226;/g,"•")}(e=function(e){return e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=(e=e.replace(/&forall;/g,"∀")).replace(/&part;/g,"∂")).replace(/&exists;/g,"∃")).replace(/&empty;/g,"∅")).replace(/&nabla;/g,"∇")).replace(/&isin;/g,"∈")).replace(/&notin;/g,"∉")).replace(/&ni;/g,"∋")).replace(/&prod;/g,"∏")).replace(/&sum;/g,"∑")).replace(/&minus;/g,"−")).replace(/&lowast;/g,"∗")).replace(/&radic;/g,"√")).replace(/&prop;/g,"∝")).replace(/&infin;/g,"∞")).replace(/&ang;/g,"∠")).replace(/&and;/g,"∧")).replace(/&or;/g,"∨")).replace(/&cap;/g,"∩")).replace(/&cap;/g,"∪")).replace(/&int;/g,"∫")).replace(/&there4;/g,"∴")).replace(/&sim;/g,"∼")).replace(/&cong;/g,"≅")).replace(/&asymp;/g,"≈")).replace(/&ne;/g,"≠")).replace(/&le;/g,"≤")).replace(/&ge;/g,"≥")).replace(/&sub;/g,"⊂")).replace(/&sup;/g,"⊃")).replace(/&nsub;/g,"⊄")).replace(/&sube;/g,"⊆")).replace(/&supe;/g,"⊇")).replace(/&oplus;/g,"⊕")).replace(/&otimes;/g,"⊗")).replace(/&perp;/g,"⊥")).replace(/&sdot;/g,"⋅")}(e)))))},urlToHttpUrl:function(e,t){return new RegExp("^//").test(e)&&(e=t+":"+e),e}},o=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,l=/^<\/([-A-Za-z0-9_]+)[^>]*>/,n=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,s=f("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),c=f("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),p=f("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),d=f("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),g=f("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),u=f("wxxxcode-style,script,style,view,scroll-view,block");function f(e){for(var t={},r=e.split(","),a=0;a<r.length;a++)t[r[a]]=!0;return t}var m=function(e,t){var r,a,i,f=[],m=e;for(f.last=function(){return this[this.length-1]};e;){if(a=!0,f.last()&&u[f.last()])e=e.replace(new RegExp("([\\s\\S]*?)</"+f.last()+"[^>]*>"),function(e,r){return r=r.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),t.chars&&t.chars(r),""}),v("",f.last());else if(0==e.indexOf("<!--")?(r=e.indexOf("-->"))>=0&&(t.comment&&t.comment(e.substring(4,r)),e=e.substring(r+3),a=!1):0==e.indexOf("</")?(i=e.match(l))&&(e=e.substring(i[0].length),i[0].replace(l,v),a=!1):0==e.indexOf("<")&&(i=e.match(o))&&(e=e.substring(i[0].length),i[0].replace(o,b),a=!1),a){r=e.indexOf("<");for(var h="";0===r;)h+="<",r=(e=e.substring(1)).indexOf("<");h+=r<0?e:e.substring(0,r),e=r<0?"":e.substring(r),t.chars&&t.chars(h)}if(e==m)throw"Parse Error: "+e;m=e}function b(e,r,a,i){if(r=r.toLowerCase(),c[r])for(;f.last()&&p[f.last()];)v("",f.last());if(d[r]&&f.last()==r&&v("",r),(i=s[r]||!!i)||f.push(r),t.start){var o=[];a.replace(n,function(e,t){var r=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:g[t]?t:"";o.push({name:t,value:r,escaped:r.replace(/(^|[^\\])"/g,"$1\\\"")})}),t.start&&t.start(r,o,i)}}function v(e,r){if(r){r=r.toLowerCase();for(a=f.length-1;a>=0&&f[a]!=r;a--);}else var a=0;if(a>=0){for(var i=f.length-1;i>=a;i--)t.end&&t.end(f[i]);f.length=a}}v()},h="",b="",v={},y=(S("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),S("br,a,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video")),x=S("abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),O=S("a,abbr,b,blockquote,br,code,col,colgroup,dd,del,div,dl,dt,em,fieldset,h1,h2,h3,h4,h5,h6,hr,i,img,ins,label,legend,li,ol,p,q,span,strong,sub,sup,table,tbody,td,tfoot,th,thead,tr,ul"),_=S("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr");S("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),S("wxxxcode-style,script,style,view,scroll-view,block");function S(e){for(var t={},r=e.split(","),a=0;a<r.length;a++)t[r[a]]=!0;return t}function w(e,t){e=function(e){return e.replace(/\r?\n+/g,"").replace(/<!--.*?-->/gi,"").replace(/\/\*.*?\*\//gi,"").replace(/[ ]+</gi,"<")}(e=function(e){return e.replace(/<\?xml.*\?>\n/,"").replace(/<.*!doctype.*\>\n/,"").replace(/<.*!DOCTYPE.*\>\n/,"")}(e)),e=i.strDiscode(e);var r=[],o={node:t,nodes:[],images:[],imageUrls:[]},l=0;return m(e,{start(e,n,s){O[e]||(e=y[e]?"div":"span");var c,p={tag:e,node:"element"};0===r.length?(p.index=l.toString(),l+=1):(void 0===(c=r[0]).nodes&&(c.nodes=[]),p.index=c.index+"."+c.nodes.length);if(y[e]?p.tagType="block":x[e]?p.tagType="inline":_[e]&&(p.tagType="closeSelf"),0!==n.length?p.attr=n.reduce((e,t)=>{var r=t.name,a=t.value;return"class"==r&&(p.classStr=a),"style"==r&&(p.styleStr=a),e[r]?Array.isArray(e[r])?e[r].push(a):e[r]=[e[r],a]:e[r]=a,e},{}):p.attr=p.attr||{},"img"===p.tag){p.imgIndex=o.images.length;var d=p.attr.src||"";""==d[0]&&d.splice(0,1),d=i.urlToHttpUrl(d,"https"),p.attr.src=Object(a.a)(d,"!730x0.jpg"),p.from=t,o.images.push(p),o.imageUrls.push(d)}if("font"===p.tag){var g=["x-small","small","medium","large","x-large","xx-large","-webkit-xxx-large"],u={color:"color",face:"font-family",size:"font-size"};for(var f in p.attr.style||(p.attr.style=[]),p.styleStr||(p.styleStr=""),u)if(p.attr[f]){var m="size"===f?g[p.attr[f]-1]:p.attr[f];p.attr.style.push(u[f]),p.attr.style.push(m),p.styleStr+=u[f]+": "+m+";"}}("source"===p.tag&&(o.source=p.attr.src),s)?(void 0===(c=r[0]||o).nodes&&(c.nodes=[]),c.nodes.push(p)):r.unshift(p)},end(e){var t=r.shift();if(t.tag,"video"===t.tag&&o.source&&(t.attr.src=o.source,delete o.source),0===r.length)o.nodes.push(t);else{var a=r[0];void 0===a.nodes&&(a.nodes=[]),a.nodes.push(t)}},chars(e){var t={node:"text",text:e,textArray:E(e)};if(0===r.length)t.index=l.toString(),l+=1,o.nodes.push(t);else{var a=r[0];void 0===a.nodes&&(a.nodes=[]),t.index=a.index+"."+a.nodes.length,a.nodes.push(t)}},comment(e){}}),o}function E(e){var t=[];if(0==h.length||!v)return(l={node:"text"}).text=e,a=[l];e=e.replace(/\[([^\[\]]+)\]/g,":$1:");for(var r=new RegExp("[:]"),a=e.split(r),i=0;i<a.length;i++){var o=a[i],l={};v[o]?(l.node="element",l.tag="emoji",l.text=v[o],l.baseSrc=b):(l.node="text",l.text=o),t.push(l)}return t}},V6ql:function(e,t,r){var a=getApp();t.a={getHotWords:()=>a.request({path:"/wscdeco/decorate/search-page/hot-words.json"})}},WEVV:function(e,t,r){var a=r("Xq7Z");t.a=Behavior({methods:{getPageSize:e=>+e===a.f.THREE||+e===a.f.HYBRID?15:10,checkIsSwipeLayout:e=>+e===a.f.SWIPE,getSkeletonNumber:e=>+e===a.f.THREE||+e===a.f.HYBRID||+e===a.f.SWIPE?3:+e===a.f.BIG?1:2}})},gElC:function(e,t,r){var a=r("Fcif"),i=r("3tyi");t.a=Behavior({methods:{computeItemSoldout:e=>2==+e.soldStatus&&0!=+e.buyWay,computeInfoData(e){return Object(i.a)(e||this.data,"showTitle","showSubTitle","showPrice","showBuyButton","buyButtonType","showSoldNum","buttonText","textAlignType","textStyleType","isPlugin","showOriginPrice","showTags")},computeInfoItemData(e,t){var r={};r["infoData."+e]=t,this.setData(Object(a.a)({},r))}}})},l3jX:function(e,t,r){t.__esModule=!0;var a=o(r("7QrE")),i=o(r("rRUq"));function o(e){return e&&e.__esModule?e:{default:e}}t.default={new2captain:a.default,old2new:i.default}},rRUq:function(e,t,r){t.__esModule=!0;var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(e[a]=r[a])}return e},i=r("3DRa");t.default=function(e){var t=e.goods,r=void 0===t?[]:t,o=e.ratio,l=void 0===o?"1,1":o,n=e.image_fill_style,s=void 0===n?"1":n,c=function(e,t){var r={};for(var a in e)t.indexOf(a)>=0||Object.prototype.hasOwnProperty.call(e,a)&&(r[a]=e[a]);return r}(e,["goods","ratio","image_fill_style"]);return r=r.map(function(e){e.skus,e.min_sku_description,e.min_sku_price;var t=e.image_url,r=e.goods_info;return(0,i.isUndefined)(r)&&t&&(e.goods_info={attachment_url:t}),(0,i.isUndefined)(e.skus)&&e.min_sku_description&&e.min_sku_price&&(e.skus=[{price:e.min_sku_price,description:e.min_sku_description}]),e}),a({goods:r,ratio:l,image_fill_style:s},c)}},vKc2:function(e,t,r){r.d(t,"b",function(){return a}),r.d(t,"c",function(){return i}),r.d(t,"a",function(){return o}),r.d(t,"g",function(){return l}),r.d(t,"h",function(){return n}),r.d(t,"i",function(){return s}),r.d(t,"l",function(){return c}),r.d(t,"m",function(){return p}),r.d(t,"e",function(){return d}),r.d(t,"d",function(){return g}),r.d(t,"k",function(){return u}),r.d(t,"f",function(){return f}),r.d(t,"j",function(){return m});var a={GOODS:0,GOODS_LIST:1},i=/^http[s]?:\/\//,o={MEET_REDUCTION:"MEET_REDUCTION",SECKILL:"SECKILL",LIMIT_TIME_DISDCOUNT:"LIMIT_TIME_DISDCOUNT",BALE:"BALE",DEPOSIT_EXPANSION:"DEPOSIT_EXPANSION",HELP_DEPOSIT_EXPANSION:"HELP_DEPOSIT_EXPANSION",GROUPON:"GROUPON",POSTAGE_FREE:"POSTAGE_FREE",SECOND_HALF:"SECOND_HALF",TUAN:"TUAN",HELP_CUT:"HELP_CUT",COUPON:"COUPON",RECOMMENDED_CARD:"RECOMMENDED_CARD"},l=["customerDiscount","mergedCustomerDiscount"],n=["seckill","limitTimeDiscount","groupon","tuan","helpCut","helpDepositExpansion","coupon"],s=["SECKILL","GROUPON","LIMIT_TIME_DISDCOUNT","TUAN"],c={primary:"primary",weak:"plain",service:"other"},p="#FAAB0C",d={SECKILL:"seckill",HELPCUT:"helpCut"},g={SHOW_INTELLIGENT_SORT:{OPEN:"1",CLOSE:"0"},IS_SHOW_ALL:{ALL:"1",CUSTOM:"0"}},u={OPEN:"1",CLOSE:"0"},f={1:"关键",0:"普通"},m={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"}}};
},{isPage:false,isComponent:false,currentFile:'packages/async-usecenter/c.js'});$gwx60_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_0 || [];
function gz$gwx60_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_0=true;
var x=['./packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_n('slot')
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'] = [$gwx60_XC_0, './packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/async-usecenter/@vant/weapp/dist/tag/index.wxml'] = $gwx60_XC_0( './packages/async-usecenter/@vant/weapp/dist/tag/index.wxml' );
	;__wxRoute = "packages/async-usecenter/@vant/weapp/dist/tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/@vant/weapp/dist/tag/index.js";define("packages/async-usecenter/@vant/weapp/dist/tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/@vant/weapp/dist/tag/index.js'});require("packages/async-usecenter/@vant/weapp/dist/tag/index.js");$gwx60_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_1 || [];
function gz$gwx60_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_1=true;
var x=['./packages/async-usecenter/common/components/theme-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_1_1()
var hG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cI=_n('slot')
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,2,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/common/components/theme-view/index.wxml'] = [$gwx60_XC_1, './packages/async-usecenter/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/async-usecenter/common/components/theme-view/index.wxml'] = $gwx60_XC_1( './packages/async-usecenter/common/components/theme-view/index.wxml' );
	;__wxRoute = "packages/async-usecenter/common/components/theme-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/common/components/theme-view/index.js";define("packages/async-usecenter/common/components/theme-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/common/components/theme-view/index.js'});require("packages/async-usecenter/common/components/theme-view/index.js");$gwx60_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_2 || [];
function gz$gwx60_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[0])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_2=true;
var x=['./packages/async-usecenter/components/external-sku/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_2_1()
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'a',['bind:close',1,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/external-sku/index.wxml'] = [$gwx60_XC_2, './packages/async-usecenter/components/external-sku/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/external-sku/index.wxml'] = $gwx60_XC_2( './packages/async-usecenter/components/external-sku/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/external-sku/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/external-sku/index.js";define("packages/async-usecenter/components/external-sku/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("hlZk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hlZk:function(t,e,a){a.r(e);var s=a("rqVN"),h=a("tqDJ"),r=getApp();Object(s.b)({name:"external-sku",properties:{show:{type:Boolean,observer(t){t&&this.data.alias&&this.fetchSkuData()}},alias:String},data:{themeClass:r.themeClass},lifetimes:{attached(){this.on("component:sku:cart",this.handleAddCart)},detached(){this.off("component:sku:cart",this.handleAddCart)}},methods:{fetchSkuData(){var{alias:t}=this.data;Object(h.a)(t).then(t=>{this.setYZData({skuData:t})}).catch(t=>{var{msg:e=""}=t;wx.showToast({title:e||"请求数据失败",icon:"none"})})},handleAddCart(t){"add"==t.type&&wx.showToast({title:"添加购物车成功",icon:"none"})},handleSkuClose(){this.setYZData({"skuData.showGoodsSku":!1}),this.triggerEvent("close")}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/external-sku/index.js'});require("packages/async-usecenter/components/external-sku/index.js");$gwx60_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_3 || [];
function gz$gwx60_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isOpen']])
Z([3,'onAfterload'])
Z([[7],[3,'bizName']])
Z([3,'更多精选商品'])
Z([1,20])
Z([3,'recommend'])
Z([[7],[3,'loadMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_3=true;
var x=['./packages/async-usecenter/components/recommend-goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_3_1()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'a',['bind:afterload',1,'bizName',1,'customRecommendName',2,'goodsNumber',3,'id',4,'loadMore',5],[],e,s,gg)
_(eN,bO)
}
eN.wxXCkey=1
eN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend-goods/index.wxml'] = [$gwx60_XC_3, './packages/async-usecenter/components/recommend-goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend-goods/index.wxml'] = $gwx60_XC_3( './packages/async-usecenter/components/recommend-goods/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/recommend-goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/recommend-goods/index.js";define("packages/async-usecenter/components/recommend-goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aOWM",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{aOWM:function(e,t,i){i.r(t);var r=i("jA1y"),s=i("u8kV"),a=i("GrZP");Object(s.c)({behaviors:[a.a],properties:{bizName:{type:String},loadMore:{type:Boolean}},data:{isOpen:!1},ready(){var e=this,{bizName:t}=this.data,i="/wsctrade/recommend-config.json";"cs~mg"===t?i="/wscump/recommend-config.json":"uc~mg"===t&&(i="/wscuser/scrm/api/benefitcard/recommend-config.json"),Object(r.c)({method:"POST",path:i,data:{bizName:t}}).then(function(t){void 0===t&&(t={});var{isOpen:i=!1}=t;e.setYZData({isOpen:i})}).catch(()=>{})},methods:{onAfterload(e){var{detail:t}=e;this.isFetching=!1,this.triggerEvent("afterload",t.recommendList)},refresh(){if(!this.isFetching){var e=this.selectComponent("#recommend");e&&e.fetchList&&e.fetchList(),this.isFetching=!0}}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/recommend-goods/index.js'});require("packages/async-usecenter/components/recommend-goods/index.js");$gwx60_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_4 || [];
function gz$gwx60_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'ump-tags-container'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([[7],[3,'normalTags']])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([3,'ump-tag'])
Z([[7],[3,'index']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_4=true;
var x=['./packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_4_1()
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
var oR=_n('view')
_rz(z,oR,'class',1,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,2,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_mz(z,'a',['color',4,'customClass',1,'key',2,'round',3,'textColor',4],[],cW,oV,gg)
_(oX,aZ)
return oX
}
cT.wxXCkey=4
_2z(z,3,hU,e,s,gg,cT,'item','index','')
}
else{fS.wxVkey=2
}
fS.wxXCkey=1
fS.wxXCkey=3
_(xQ,oR)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'] = [$gwx60_XC_4, './packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend/components/ump-tags/index.wxml'] = $gwx60_XC_4( './packages/async-usecenter/components/recommend/components/ump-tags/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/recommend/components/ump-tags/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/recommend/components/ump-tags/index.js";define("packages/async-usecenter/components/recommend/components/ump-tags/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("dEtN",{dEtN:function(t,e,o){o.r(e);Component({data:{colors:{tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},properties:{show:{type:Boolean,value:!1},goodsInfo:Object,maxCount:{type:Number,value:1}},observers:{goodsInfo(t){void 0===t&&(t={});var{showDefaultTags:e=[],showTags:o=[]}=t;this.setData({normalTags:o.filter(t=>t).slice(0,this.data.maxCount),defaultTags:e.filter(t=>t).slice(0,this.data.maxCount)})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/recommend/components/ump-tags/index.js'});require("packages/async-usecenter/components/recommend/components/ump-tags/index.js");$gwx60_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_5 || [];
function gz$gwx60_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTitle']])
Z([[7],[3,'curTitleConfig']])
Z([3,'title'])
Z([3,'handleLoadMore'])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([[7],[3,'isLoading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyButtonType']])
Z([3,'recommend-list'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkType']])
Z([3,'goods-item-corner-mark'])
Z([3,'d'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-recommend'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'layout']])
Z([[7],[3,'recommendList']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showBuyButton']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSoldNum']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showUmpTags']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'sizeType']])
Z([1,2])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textAlignType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textStyleType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[39])
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[41])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_5=true;
var x=['./packages/async-usecenter/components/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_5_1()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
var o4=_n('a')
_rz(z,o4,'componentData',1,e,s,gg)
_(e2,o4)
}
var x5=_n('slot')
_rz(z,x5,'name',2,e,s,gg)
_(r,x5)
var o6=_mz(z,'e',['bind:load',3,'finished',1,'loading',2],[],e,s,gg)
var f7=_mz(z,'b',['bind:buy',6,'bind:item-click',1,'borderRadiusType',2,'buttonText',3,'buyBtnExpress',4,'buyButtonType',5,'class',6,'cornerMarkImage',7,'cornerMarkType',8,'goodsMargin',11,'heightStyle',12,'id',13,'imageFillStyle',14,'imageRatio',15,'layout',16,'list',17,'pageMargin',18,'showBuyButton',19,'showCornerMark',20,'showLastSelfDefineItem',21,'showOriginPrice',22,'showPrice',23,'showSoldNum',24,'showSubTitle',25,'showTitle',26,'showUmpTags',27,'sizeType',28,'skeletonNumber',29,'textAlignType',30,'textStyleType',31,'umpTagsMaxCount',32],['wx-goods-item-corner-mark',9,'wx-goods-item-ump-tags',10],e,s,gg)
var c8=_n('view')
_rz(z,c8,'slot',39,e,s,gg)
var h9=_n('slot')
_rz(z,h9,'name',40,e,s,gg)
_(c8,h9)
_(f7,c8)
_(o6,f7)
_(r,o6)
var b3=_v()
_(r,b3)
if(_oz(z,41,e,s,gg)){b3.wxVkey=1
var o0=_mz(z,'c',['bind:close',42,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(b3,o0)
}
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/recommend/index.wxml'] = [$gwx60_XC_5, './packages/async-usecenter/components/recommend/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/recommend/index.wxml'] = $gwx60_XC_5( './packages/async-usecenter/components/recommend/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/recommend/index.js";define("packages/async-usecenter/components/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aY+m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"aY+m":function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("2wjL"),r=a("8B9M"),n=a("tqDJ"),d=a("GFa9"),l=a("OPDa"),h=a("XCh3"),m=a("jA1y"),c={coupon:(e,t)=>(t.item_id=e.activityId,t),note:(e,t)=>(t.item_id=e.noteId,t)},u={layout:1,size_type:0,border_radius_type:2,image_ratio:1,image_fill_style:1,text_style_type:1,text_align_type:"left",page_margin:16,goods_margin:8,show_title:!0,show_sub_title:!1,show_price:!0,show_origin_price:!1,show_buy_button:!1,show_corner_mark:!1,corner_mark_type:0},g=a("Xq7Z"),p={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"},y=a("1Uvd"),v=Object(r.a)();Component({behaviors:[],options:{multipleSlots:!0},properties:{bizName:String,goodsNumber:Number,layoutConfig:{type:Object,value:{},observer(e){e&&this.setData({curLayoutConfig:o.a.toCamelCase(e)})}},titleConfig:{type:Object,value:{}},pageRandomNumber:{type:String,value:Object(y.a)(8)},componentIndex:{type:Number,value:0},customRecommendName:{type:String,value:""},hasCustomClickHandler:{type:Boolean,value:!1},handleGoodsItemClick:{type:Function},handleGoodsBuy:{type:Function},showLastSelfDefineItem:{type:Boolean,value:!1},page:{type:Number,value:1},loadMore:{type:Boolean,value:!1},handleLoadMore:{type:Function}},data:{heightStyle:"",isLoading:!1,recommendList:[],curLayoutConfig:{},curTitleConfig:{},showTitle:!1,recommendName:"个性化推荐",themeClass:v.themeClass},attached(){this.initTitle(),this.initList()},ready(){var{sizeType:e,layout:t}=this.data.curLayoutConfig;if(+t===g.f.SMALL&&+e!==g.j.WATERFALL)return this.createSelectorQuery().select(".recommend-list >>> .c-goods-recommend >>> .goods-item").boundingClientRect(e=>{e&&e.height>0?this.setData({heightStyle:"overflow: hidden;height: "+Math.ceil(Number(e.height))+"px;"}):this.setData({heightStyle:"height: auto;"})}).exec();this.setData({heightStyle:"height: auto;"})},methods:{initTitle(){var e=o.a.toCamelCase(this.data.titleConfig||{}),{customRecommendName:t}=this.data,{recommendName:a}=this.data,i={title:e.title,show_method:e.showMethod,sub_title:e.subTitle,backgroundColor:e.backgroundColor};t?a=t:e.title&&e.showTitleComponent&&(a=e.title),this.setData({recommendName:a,curTitleConfig:i,showTitle:e.showTitleComponent||!1})},initList(){var e=Object(i.a)({},u,o.a.toSnakeCase(this.data.layoutConfig));this.setData({curLayoutConfig:o.a.toCamelCase(e)}),this.fetchList(1)},computedExtraRecs(){var{layout:e}=this.data.curLayoutConfig;return 1==+e?"note,coupon":""},fetchList(e){var t,{bizName:a,goodsNumber:r,recommendName:n,loadMore:d}=this.data;(t={page:e,pageSize:r,isMini:!0,bizName:a,buyerId:v.getBuyerId()||0,storeId:v.getOfflineId()||0,extraRecs:this.computedExtraRecs()},Object(m.c)({path:"/wscdeco/goods-api/recommend/list.json",data:t})).then(t=>{var{list:a=[],has_more:r=!1}=t,l=[],m=o.a.toCamelCase(a),u=m.some(e=>e.showRankingInfo),{heightStyle:g}=this.data;if(u&&-1!==g.indexOf("overflow")){var y=g.replace(/[^0-9]/gi,"");g="overflow: hidden;height:"+(+y+20)+"px"}m.map((e,t)=>{var a=this.getBannerId(t+1);e.type=e.itemType,"goods"!==e.type&&(e.isExtra=!0);var{rankNo:o,rankType:r}=e.extendedData||{},d="";o&&r&&(d="本店"+p[r]+"第"+o),e.showExtra=!!d,e.extra=[];var h={};d&&(e.extra.push({text:d,color:"var(--icon, #323233)"}),h={rank_type:r,rank_no:o});var m=Object(i.a)({item_id:e.id,item_type:e.type||"goods",banner_id:a,g_kdt_id:e.kdtId,alg:e.algs,recommend_name:n},h);return c[e.type]&&(m=c[e.type](e,m)),e.loggerParams=m,e.bannerId=a,e.h5Url=s.a.add(e.url,Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),e.url=s.a.add("/pages/goods/detail/index",Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),l.push(m),e});var v=this.data.recommendList.concat(m);this.setData({recommendList:v,isLoading:!1,hasMore:r&&d,page:e,heightStyle:g}),Object(h.a)(Object(h.b)("view",l)),this.triggerEvent("afterload",{recommendList:v})}).catch(()=>{this.setData({isLoading:!1})})},handleLoadMore(){this.data.isLoading||this.fetchList(this.data.page+1)},getBannerId(e){var{componentIndex:t,pageRandomNumber:a}=this.data;return l.a.getPageSpmTypeId()+"~recService."+(t+1)+"~"+e+"~"+a},handleGoodsItemClick(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsItemClick",e.detail);var{loggerParams:t=null,url:a="",alias:i,extendedData:o}=e.detail,r=a;if(!/^http[s]?:\/\//.test(a)&&t||(r="/pages/goods/detail/index?alias="+i),o&&o.isKdtUnion){var n=s.a.add(o.cpsPath,{s:o.shortUrl.split("/").pop()});wx.navigateToMiniProgram({appId:o.appid,path:n})}else d.a.navigate({url:r})},handleGoodsBuy(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsBuy",e.detail);var t=e.currentTarget.dataset.alias||e.detail.alias;Object(n.a)(t).then(e=>{this.setData({skuData:e})}).catch(e=>{})},handleSkuClose(){this.setData({"skuData.showGoodsSku":!1})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/recommend/index.js'});require("packages/async-usecenter/components/recommend/index.js");$gwx60_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_6 || [];
function gz$gwx60_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'search-position__wrap '],[[2,'?:'],[[7],[3,'isStartFixed']],[1,'search-position__wrap--fixed'],[1,'']]])
Z([a,[3,'top:'],[[7],[3,'stickyTop']],[3,'px; transition: linear top '],[[7],[3,'transitionTime']],[3,'ms;']])
Z([[7],[3,'isAlignLeft']])
Z([1,true])
Z([a,[3,'search-input__'],[[7],[3,'borderMethodStyle']]])
Z([a,[3,'background-color: '],[[7],[3,'borderStyleColor']],[3,';height: '],[[7],[3,'borderStyleHeight']],[3,'px;']])
Z([[2,'?:'],[[7],[3,'scrollWords']],[1,''],[[2,'||'],[[6],[[7],[3,'hotSearchKeys']],[1,0]],[1,'搜索商品']]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'textAlignMethod']],[1,1]],[[7],[3,'scrollWords']]],[1,'margin-right: 200px'],[1,'']])
Z([a,[3,'height: '],[[7],[3,'componentHeight']],[3,'px;padding: 5px 15px; background-color: '],[[7],[3,'searchBg']],[3,';']])
Z([[7],[3,'textColor']])
Z([[7],[3,'scrollWords']])
Z([[7],[3,'showScan']])
Z([3,'handleScanIconTap'])
Z([3,'scan_icon'])
Z(z[9])
Z([3,'scan'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_6=true;
var x=['./packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_6_1()
var oBB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tEB=_mz(z,'a',['alignLeft',2,'disabled',1,'inputClass',2,'inputStyle',3,'placeholder',4,'searchIconStyle',5,'searchStyle',6,'textColor',7],[],e,s,gg)
_(oBB,tEB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,10,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,11,e,s,gg)){aDB.wxVkey=1
var eFB=_mz(z,'b',['catchtap',12,'class',1,'color',2,'name',3],[],e,s,gg)
_(aDB,eFB)
}
lCB.wxXCkey=1
aDB.wxXCkey=1
aDB.wxXCkey=3
_(r,oBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'] = [$gwx60_XC_6, './packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'] = $gwx60_XC_6( './packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/captain-components/goods-search/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/captain-components/goods-search/index.js";define("packages/async-usecenter/components/showcase/captain-components/goods-search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aWL2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{aWL2:function(e,t,i){i.r(t);var o=i("Ix7h"),s=i("z1RG"),r=i("gNlG");function a(e){var{scrollCheckFunc:t}=this.data;t||(t=Object(o.a)(e=>{var{isStartFixed:t,isNeedFixedScroll:i,isFixed:o,searchScrollTop:r,componentHeight:a}=this.data;if(t&&i){var c=e.scrollTop<r;if(o!==c&&s.a.hasStickyControlItem("searchTop")){s.a.publicStickyControlSubscribe("searchTop",c,a);var{positionTop:l}=s.a.getStickyControlItem("searchTop")||{},h=s.a.getStickyControlNextTop("searchTop")-a,n=c?l:h;this.setData({isFixed:c,stickyTop:n})}this.setData({searchScrollTop:e.scrollTop})}},300),this.setData({scrollCheckFunc:t},()=>{e&&e()}))}Component({behaviors:[r.a],options:{addGlobalClass:!0},properties:{positionType:{type:Number,value:0},positionShowMethod:{type:Number,value:0},textAlignMethod:{type:Number,value:0},hotSearchKeys:{type:Array,value:[]},textColor:String,searchBg:String,borderMethodStyle:String,borderStyleColor:String,borderStyleHeight:{type:Number,value:40},zIndex:Number,scrollWords:Boolean,scrollInterval:Number,showScan:Boolean},data:{inputWidth:"auto",isNeedFixed:!1,isStartFixed:!1,isFixed:!1,isNeedFixedScroll:!1,hasGetSearchTop:!1,searchTop:0,isAlignLeft:!0,searchScrollTop:0,scrollCheckFunc:null,stickyTop:0,transitionTime:300,componentHeight:40},attached(){var{isNeedFixed:e,isFixed:t,isNeedFixedScroll:i,isAlignLeft:o,positionType:r,textAlignMethod:a,positionShowMethod:c,borderStyleHeight:l}=this.data;e=t=1==+r,i=1==+c,o=0==+a;var h=l+10;this.setData({isNeedFixed:e,isFixed:t,isNeedFixedScroll:i,isAlignLeft:o,componentHeight:h,stickyTop:i?-h:0}),e&&(s.a.setStickyControlSubscribe(this.handelStickyTop,this,"searchTop"),s.a.setStickyControlCheckItem("searchTop",0),i&&(this.pageKey=this.setPageScrollControlSubscribe(this.searchScroll,this)))},ready(){var{isNeedFixed:e}=this.data;e&&this.searchScrollObserve()},detached(){this.delPageScrollControlSubscribe(this.searchScroll,this,this.pageKey)},methods:{searchScrollObserve(){var{isNeedFixedScroll:e,componentHeight:t}=this.data;wx.createIntersectionObserver(this,{thresholds:[1]}).relativeToViewport().observe(".search-position__view",t=>{var{top:i}=t.boundingClientRect,o=i<=0,{zIndex:r}=this.data;121!==r&&s.a.setStickyControlCheckItem("searchTop",o?r:0,!0),e?s.a.setStickyControlItem("searchTop",0,o):this.searchStickyControl(o)}),e&&wx.createIntersectionObserver(this,{thresholds:[0]}).relativeToViewport().observe(".search-position__view",e=>{var{top:i}=e.boundingClientRect,o=i<=-t,s=-t;this.setData({isStartFixed:o,stickyTop:s})})},searchStickyControl(e){var{isNeedFixedScroll:t,componentHeight:i}=this.data,o=t?0:i;s.a.setStickyControlItem("searchTop",o,e);var{positionTop:r=0}=s.a.getStickyControlItem("searchTop")||{},a=t?-i:r;this.setData({isStartFixed:e,stickyTop:a})},searchScroll(e){this.handelScrollPosition(e)},handelStickyTop(e){var{type:t,stickyTop:i=0}=e;"stickyTop"===t&&this.setData({stickyTop:i})},handelScrollPosition(e){var{scrollCheckFunc:t}=this.data;t?t(e):a.call(this,()=>{var{scrollCheckFunc:t}=this.data;t(e)})},handleSwiperChange(e){this.triggerEvent("swipe-change",e)},handleScanIconTap(){this.triggerEvent("scan-icon-click")},noop(){}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/captain-components/goods-search/index.js'});require("packages/async-usecenter/components/showcase/captain-components/goods-search/index.js");$gwx60_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_7 || [];
function gz$gwx60_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'zan-search zan-cell '],[[2,'?:'],[[2,'&&'],[[7],[3,'onlySearch']],[[2,'!'],[[7],[3,'alignLeft']]]],[1,'center-placeholder'],[1,'']],[3,' '],[[7],[3,'searchClass']]])
Z([[7],[3,'searchStyle']])
Z([a,[3,'zan-cell__bd zan-search__form '],[[2,'?:'],[[7],[3,'useCancel']],[1,'zan-search__form--cancel'],[1,'']],[3,' input-class']])
Z([a,[3,'max-width: auto; '],[[7],[3,'inputStyle']]])
Z([3,'search__icon'])
Z([[7],[3,'textColor']])
Z([3,'search'])
Z([[7],[3,'searchIconStyle']])
Z([[2,'>'],[[6],[[7],[3,'range']],[3,'length']],[1,0]])
Z([[7],[3,'keyword']])
Z([[7],[3,'useCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_7=true;
var x=['./packages/async-usecenter/components/showcase/captain-components/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_7_1()
var oHB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oJB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var hMB=_mz(z,'a',['class',4,'color',1,'name',2,'style',3],[],e,s,gg)
_(oJB,hMB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,8,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,9,e,s,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(oHB,oJB)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,10,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
_(r,oHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/search/index.wxml'] = [$gwx60_XC_7, './packages/async-usecenter/components/showcase/captain-components/search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/search/index.wxml'] = $gwx60_XC_7( './packages/async-usecenter/components/showcase/captain-components/search/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/captain-components/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/captain-components/search/index.js";define("packages/async-usecenter/components/showcase/captain-components/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("TsDn",{TsDn:function(e,t){Component({externalClasses:["search-class","input-class","cancel-class"],properties:{show:{type:Array,value:["icon","cancel"]},cancelText:{type:String,value:"取消"},keyword:{type:String,value:""},pickerWidth:{type:Number,value:55},searchClass:String,placeholder:{type:String,value:"请输入查询关键字",observer(e){var t=0,a=/^[A-Za-z1-9]$/;e.split("").forEach(e=>{t+=a.test(e)?10.5:15}),this.setData({placeholderText:e,inputWidth:t+"px"})}},range:{type:Array,value:[]},rangeIndex:{type:Number,value:0},useCancel:{type:Boolean},onlySearch:{type:Boolean,value:!1},alignLeft:{type:Boolean,value:!1},searchStyle:String,cancelStyle:String,inputStyle:{type:String,value:"height:36px;"},innerInputStyle:String,focus:{type:Boolean,value:!1},disabled:{type:Boolean,value:!1},textColor:{type:String,value:"#969799"},adjustPosition:{type:Boolean,value:!0},searchIconStyle:String,showScan:Boolean},data:{inputWidth:"auto",placeholderText:""},attached(){this.data.useCancel||this.data.range.length||this.setData({onlySearch:!0}),setTimeout(()=>{this.setData({placeholderText:this.data.placeholder})},0)},methods:{pickerChange(e){var{value:t}=e.detail;this.triggerEvent("pickerchange",{value:t,text:this.data.range[t]})},search(e){this.triggerEvent("search",{value:e.detail.value})},inputChange(e){this._inputvalue=e.detail.value,this.triggerEvent("change",{value:e.detail.value})},cancelSearch(){this.triggerEvent("cancel"),this.setData({keyword:""})},focus(){this.data.onlySearch&&this.setData({onlySearch:!1}),this.triggerEvent("focus")},blur(){this.data.useCancel||this.data.range.length||this._inputvalue||this.setData({onlySearch:!0}),this.triggerEvent("blur")},clearInput(){this.setData({focus:!0}),this.triggerEvent("change",{value:""})}}})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/captain-components/search/index.js'});require("packages/async-usecenter/components/showcase/captain-components/search/index.js");$gwx60_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_8 || [];
function gz$gwx60_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleLoadMore'])
Z([[2,'||'],[[7],[3,'isSwipeLayout']],[[2,'!'],[[7],[3,'isAsync']]]])
Z([[2,'!'],[[7],[3,'needLoadMore']]])
Z([[7],[3,'loading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z(z[1])
Z([[6],[[7],[3,'goodsData']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'goodsData']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'componentData']],[3,'componentIndex']])
Z([[6],[[7],[3,'goodsData']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'goodsData']],[3,'cornerMarkType']])
Z([[7],[3,'exhibitionTag']])
Z([[7],[3,'extraData']])
Z([3,'c'])
Z([3,'d'])
Z([3,'b'])
Z([[6],[[7],[3,'goodsData']],[3,'goodsMargin']])
Z([3,'cap-goods-layout'])
Z([[6],[[7],[3,'goodsData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'goodsData']],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[2,'&&'],[[7],[3,'isShowMore']],[[2,'=='],[[6],[[7],[3,'goodsData']],[3,'goodsFrom']],[1,1]]])
Z([[6],[[7],[3,'goodsData']],[3,'layout']])
Z([[7],[3,'curGoodsList']])
Z([[7],[3,'moreUrl']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openSwipePagination']],[[2,'!=='],[[6],[[7],[3,'curGoodsList']],[3,'length']],[1,0]]],[[2,'||'],[[7],[3,'needLoadMore']],[[2,'&&'],[[7],[3,'isFromGoodsList']],[[2,'!'],[[2,'!'],[[7],[3,'moreUrl']]]]]]])
Z([[6],[[7],[3,'goodsData']],[3,'pageMargin']])
Z([[6],[[7],[3,'goodsData']],[3,'showCornerMark']])
Z([[2,'=='],[[6],[[7],[3,'goodsData']],[3,'showCornerMarkVal']],[1,2]])
Z([[6],[[7],[3,'goodsData']],[3,'sizeType']])
Z([[2,'||'],[[7],[3,'curSkeletonNumber']],[[7],[3,'skeletonNumber']]])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_8=true;
var x=['./packages/async-usecenter/components/showcase/goods/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_8_1()
var cOB=_mz(z,'e',['autoCheck',0,'bind:load',1,'disabled',1,'finished',2,'loading',3],[],e,s,gg)
var oPB=_mz(z,'a',['bind:buy',5,'bind:item-click',1,'bind:load-more',2,'borderRadiusType',3,'buyBtnExpress',4,'componentIndex',5,'cornerMarkImage',6,'cornerMarkType',7,'exhibitionTag',8,'extraData',9,'goodsMargin',13,'id',14,'imageFillStyle',15,'imageRatio',16,'infoData',17,'isShowMore',18,'layout',19,'list',20,'moreUrl',21,'openSwipePagination',22,'pageMargin',23,'showCornerMark',24,'showLabel',25,'sizeType',26,'skeletonNumber',27],['wx-goods-item-extra',10,'wx-goods-item-price',11,'wx-goods-item-tag-info',12],e,s,gg)
_(cOB,oPB)
_(r,cOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/goods/index.wxml'] = [$gwx60_XC_8, './packages/async-usecenter/components/showcase/goods/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/goods/index.wxml'] = $gwx60_XC_8( './packages/async-usecenter/components/showcase/goods/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/goods/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/goods/index.js";define("packages/async-usecenter/components/showcase/goods/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("aHSU",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{aHSU:function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("rDSc"),n=a("2wjL"),r=a("lCVF"),l=a.n(r),d=a("cqgp"),c=a("yUfZ"),m=a("GFa9"),p=a("94rf"),g=a("lZq6"),h=a("GXW/"),u=a("Yfvy"),f=a("vKc2"),v=a("WEVV"),y=a("gElC");Component({behaviors:[g.a,h.a,v.a,y.a],properties:{componentData:{type:Object,value:{},observer(e){this.setObserveComponentData(e)}},exhibitionTag:Boolean,isAsync:Boolean,redirectType:{type:Number,value:3},openSwipePagination:{type:Boolean,value:!0},needLoggerParams:{type:Boolean,value:!1},skeletonNumber:{type:Number,value:0},templateId:{type:Number,value:0}},data:{isShowMore:!1,goodsData:{},curGoodsList:[],loading:!1,needLoadMore:!0,loadingMore:!1,page:1,isPullDownRefresh:!1,moreUrl:"",curSkeletonNumber:0,hasRankInfoDTO:!1},attached(){this.setData(this.getComponentData())},methods:{getComponentData(){var{componentData:e}=this.data,t=o.a.toCamelCase(e),{goodsFrom:a,intelligentSortConfig:i={},showSoltOutDisplay:s}=t,n=+a===f.b.GOODS_LIST,r=this.checkIsSwipeLayout(t.layout),l=this.computeInfoData(t);t.showUmpAmbience&&(l.showOriginPrice=!0);var d={infoData:l,goodsData:t,isShowMore:!1,loading:!1,needLoadMore:!0,loadingMore:!1,page:1,isFromGoodsList:n,isSwipeLayout:r,intelligentSortConfig:i,showSoltOutDisplay:s};return void 0!==s&&(d.showSoltOutDisplay=s),d},onPullDownRefresh(){if(!this.isComponentHide){var{isAsync:e}=this.data;e&&this.setData({isPullDownRefresh:!0},()=>{this.setObserveComponentData()})}},setObserveComponentData(e){e=e||this.data.componentData;var{isAsync:t,needLoggerParams:a}=this.data;if(t)this.setData(Object(i.a)({curGoodsList:[]},this.getComponentData()),()=>{var{isSwipeLayout:e,isPullDownRefresh:a}=this.data;t&&(e||a)&&this.handleLoadMore()});else{var s=o.a.toCamelCase(e),n=[];this.checkHasRankInfoDTO(s.goods||[]);var r=s.goods.map((e,t)=>((e=this.computedUmpAmbience(e)).loggerParams?e.loggerParams=o.a.toSnakeCase(e.loggerParams||{}):a&&(e=this.setGoodsItemLoggerParams(e,t),n.push(e.loggerParams)),e=this.setSalesManRebateInfo(e),(e=this.setMenberDiscount(e)).isSoldout=2==+e.soldStatus&&0!=+e.buyWay,e));this.setData({curGoodsList:r,"goodsData.showSoldNum":s.showSoldNum||!1,"infoData.showSoldNum":s.showSoldNum||!1}),n.length&&this.ensureAppLogger("view",n)}},handleGoodsBuy(e){e.detail.alias&&this.triggerEvent("buy",e.detail)},handleGoodsItemClick(e){var{loggerParams:t=null,url:a="",alias:i}=e.detail,o=a;if(!f.c.test(a)&&t||(o="/pages/goods/detail/index?alias="+i),e.detail.activityInfos&&e.detail.activityInfos.length){var{type:s,activityId:r,activityAlias:l}=e.detail.activityInfos[0];"helpCut"===s&&(o=n.a.add(o,{activityId:r,type:s})),"seckill"===s&&(o=n.a.add(o,{type:s,activityId:l}))}m.a.navigate({url:o})},setGoodsItemLoggerParams(e,t,a){void 0===a&&(a="0");var o=this.getBannerId(t+1),{componentData:s}=this.data,{rankNo:r,rankType:l}=e.rankInfoDTO||{},d={};r&&l&&(d={rank_no:r,rank_type:l});var c=Object(u.b)(s.type,this.getCloudLoggerInfo(e)),m=Object(i.a)({goods_id:e.id,item_id:e.id,item_type:"goods",banner_id:o,good_title:e.title,alg_id:a},this.getComponentLoggerExtraParams(),c,d);return e.loggerParams=m,e.isSoldout=2==+e.soldStatus&&0!=+e.buyWay,e.origin?e.originPrice=e.origin:+e.activityPrice<+e.price&&(e.originPrice=e.price),e.preUrl="/pages/goods/detail/index?alias="+e.alias,e.price=e.activityPrice,(e=this.computedUmpAmbience(e)).url=n.a.add(e.preUrl,Object(i.a)({banner_id:o,alg_id:a,rank_no:r,rank_type:l},this.getComponentLoggerExtraParams(),d)),e},fetchGoodsList(){var{loading:e,needLoadMore:t,page:a,componentData:n={},goodsData:r,kdtId:l,isAsync:d,offlineId:m,isPlugin:g,isPullDownRefresh:h,isFromGoodsList:u,isSwipeLayout:v,templateId:y}=this.data;if(!e&&t&&d){var{goodsFrom:x,goodsList:b={},goodsIds:C=[],goodsNumberV2:S,goodsNumber:w,intelligentSortConfig:I={},showSoltOutDisplay:k}=o.a.toCamelCase(n),L=+(S||w||0),{id:O}=b,{layout:D,showUmpAmbience:_}=r,T=this.getPageSize(D),P=(a-1)*T,A=C.slice(P,P+T).join(","),R=L<T?L:T,M=u?R:A.length,N=this.getSkeletonNumber(D),j=M>N?N:M;if(u||0!==A.length){var E=C.join(","),U=C.join(","),G=T;if(I.pageSize=G,u||I.showIntelligentSort!==f.d.SHOW_INTELLIGENT_SORT.OPEN&&k!==f.k.OPEN||(I.isShowAll===f.d.IS_SHOW_ALL.CUSTOM&&(U=C.slice(0,I.goodsNumber).join(",")),0!==G))return this.setData({curSkeletonNumber:j,loading:!v}),p.a({tagId:O,page:a,pageSize:R,goodsIds:A,goodsFrom:x,kdtId:l,offlineId:m,goodsNumber:L,needActivity:_?1:0,intelligentSortConfig:I,showSoltOutDisplay:k,allGoodsIds:E,activityPriceIndependent:1,templateId:y}).then(e=>{var{list:t=[],has_more:n,alg_id:r}=e,l="";if(u&&n){var{title:d="",alias:m="",url:p=""}=b,{url:y}=Object(c.a)("tag",{link_title:d,alias:m,link_url:p});l=y}else if(!u&&v){var{url:x}=Object(c.a)("allgoods",{link_title:"查看全部"});l=x}var S={},w=o.a.toCamelCase(t),k=[];w.map((e,t)=>{var a=this.setGoodsItemLoggerParams(e,t,r),i="",{labelViewModel:{labelGroupModels:o=[]}={}}=e;return o.length>0&&o.some(e=>{var t,{labelModels:a=[],type:o}=e;return"关键"===f.f[o]&&a.length>0&&(i=(null==(t=a[0])?void 0:t.name)||"",!0)}),e.keyLabel=i,k.push(a.loggerParams),a}),this.ensureAppLogger("view",k);var O,D=1===a?[]:this.data.curGoodsList||[],_=D.length;this.checkHasRankInfoDTO(w);for(var P=0;P<w.length;P++){w[P]=this.setSalesManRebateInfo(w[P]),w[P]=this.setMenberDiscount(w[P]);var A=P+_,R="curGoodsList["+A+"]";D[A]||(S[R]=Object(s.a)(w[P],["id","buy_url","image_id","total_stock","postage","picture","pre_sale_type"]),S[R].goodsId=w[P].id)}O=h&&1===a?{curGoodsList:w}:Object(i.a)({},S);var M,N=a*T,j=C.slice(N,N+T);u?M=L-N>0&&n:(M=j&&0!==j.length,u||I.showIntelligentSort!==f.d.SHOW_INTELLIGENT_SORT.OPEN||I.isShowAll!==f.d.IS_SHOW_ALL.CUSTOM||(M=0!==U.split(",").slice(N,N+T).length));var E=n&&0!==t.length&&!g&&!M&&!v;this.handleLoadEnd(Object(i.a)({},O,{moreUrl:l,isPullDownRefresh:!1,page:a+1,needLoadMore:!!M,isShowMore:!!E})).then(()=>{if(v){if(0===t.length)return void this.handleLoadMore();this.selectComponent("#cap-goods-layout").setSwipeStatus({loading:!1,swipeFinished:!M,isPullDownRefresh:h})}})}).catch(()=>{setTimeout(()=>{this.handleLoadEnd()},100)});this.handleLoadEnd()}else this.handleLoadEnd()}},computedUmpAmbience(e){var{showUmpAmbience:t=!1}=this.data.goodsData,{activityInfos:a=[]}=e;return a&&a.length?(this.data.infoData&&!this.data.infoData.showTags&&this.setData({"infoData.showTags":!0}),t?(e.tagsList=a.filter(e=>f.i.indexOf(e.type)<0),e.tagsList=this.computedPostageActivity(e.tagsList),e=this.computedPriceActivity(e),e=this.computedMenberActivity(e)):this.computedTags(e)):e},computedTags(e){var{activityInfos:t=[]}=e;return t&&t.length>=1&&(e.tagsList=t.map(t=>{var{type:a,labelThemeType:i,activityAlias:o,activityId:s}=t;return t.theme=i,t.theme===f.l.other&&(t.color=f.m),a===f.e.SECKILL&&o&&(e.preUrl="/packages/goods/seckill/index?alias="+o),a===f.e.HELPCUT&&s&&(e.preUrl=n.a.add("/packages/goods/help-cut/index",{alias:e.alias,activityId:s,type:"helpcut"})),t})),e=this.computedMenberActivity(e)},checkHasRankInfoDTO(e){if(!this.data.hasRankInfoDTO){var t=e.some(e=>e.rankInfoDTO&&0!==Object.keys(e.rankInfoDTO).length);this.setData({hasRankInfoDTO:t})}},setSalesManRebateInfo(e){var{rankNo:t,rankType:a}=e.rankInfoDTO||{},i="";t&&a&&(i="本店"+f.j[a]+"第"+t);var{maxCommissionStr:o}=Object(d.a)({profitRange:[e.salesmanRebateMaxPrice],commissionSendType:e.salesmanCommissionSendType,commissionConfigDTO:e.salesmanCommissionConfigDTO,customPointsName:e.customPointsName}),s=!!o,n=!!+e.guideCommission;if(e.showExtra=s||e.extension&&(e.extension.openSalesmanBooth||e.extension.openGuideBooth)||this.data.hasRankInfoDTO||n,e.extra=[],e.showExtra)if(s&&!i)e.extra.push({text:"最高赚 "+o});else if(!n||s||i)this.data.hasRankInfoDTO&&e.extra.push({text:i,color:"var(--icon, #323233)"});else{var r=l()(Number(e.guideCommission));e.extra.push({text:"预计赚"+r+"元"})}return e},setMenberDiscount(e){if(e&&e.extra&&Array.isArray(e.extra)&&e.extra.length>0&&e.extra.find(e=>e.text&&""!==e.text.trim()))return e;var t=!!e.showRecommendedCard,a=!!e.recommendedCard;return t&&(e.showExtra=!0),e&&e.extra&&Array.isArray(e.extra)&&0===e.extra.length&&a?e.extra.push({text:e.recommendedCard,color:"#999999"}):e&&e.extra&&Array.isArray(e.extra)&&e.extra.length>0&&e.extra[e.extra.length-1]&&a?(e.extra[e.extra.length-1].text=e.recommendedCard,e.extra[e.extra.length-1].color="#999999"):(e.extra=[],a&&e.extra.push({text:e.recommendedCard,color:"#999999"})),e},computedPostageActivity(e){var t={},a=[],i=[];return e.map((e,o)=>{if(e.type===f.a.MEET_REDUCTION||e.type===f.a.POSTAGE_FREE){var{postageFreeType:s}=e;if(t[0])return a.push(o),e;0==+s&&(a=[...a,...i]),+s>0&&i.push(o),t[s]?+e.postageFreeThreshold>=t[s].postageFreeThreshold?a.push(o):(a.push(t[s].index),t[s]={postageFreeThreshold:+e.postageFreeThreshold,index:o}):t[s]={postageFreeThreshold:+e.postageFreeThreshold,index:o}}return e}).filter((e,t)=>a.indexOf(t)<0)},computedPriceActivity(e){var{activityInfos:t=[]}=e,a=t.filter(e=>f.i.indexOf(e.type)>-1);if(!a.length)return e;var{originPrice:i,priceLabel:o,activityPrice:s}=a[0];return e.originPrice=i?parseFloat(+i/100).toFixed(2):e.originPrice,e.price=s?parseFloat(+s/100).toFixed(2):e.price,e.tagsList.unshift({label:o,theme:"primary"}),e},computedMenberActivity:e=>(e.tagsList.find(e=>{var{type:t}=e;return f.g.includes(t)})&&(e.tagsList=e.tagsList.filter(e=>{var{type:t}=e;return!f.h.includes(t)})),e),handleLoadEnd(e){return void 0===e&&(e={}),new Promise(t=>{this.setData(Object(i.a)({},e,{curSkeletonNumber:0,loading:!1,loadingMore:!1}),()=>{t()})})},handleLoadMore(){var{loading:e,needLoadMore:t,loadingMore:a,isAsync:i}=this.data;i&&!e&&t&&!a&&this.setData({loadingMore:!0},()=>{this.fetchGoodsList()})}}})},cqgp:function(e,t,a){var i=function(){return(i=Object.assign||function(e){for(var t,a=1,i=arguments.length;a<i;a++)for(var o in t=arguments[a])Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e}).apply(this,arguments)};t.a=function(e){var t=e.profitRange,a=void 0===t?[]:t,o=e.commissionSendType,s=void 0===o?0:o,n=e.customPointsName,r=void 0===n?"积分":n,l=e.commissionConfigDTO,d=a[0],c=a[1],m=function(e){var t=e.sendType,a=e.pointsName,i=e.config,o=e.maxCommission,s=e.minCommission,n=!!t;if(n&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,d=i.points,c=void 0===d?0:d;o=parseInt(String(Math.floor(o/l)*c),10),s=parseInt(String(Math.floor(s/l)*c),10)}else o/=100,s/=100;return{maxCommissionStr:n?""+o+a:"¥"+o,minCommissionStr:n?""+s+a:"¥"+s,maxCommissionAmount:o,minCommissionAmount:s}}({sendType:s,pointsName:r,config:l,maxCommission:c=c||d,minCommission:d}),p=m.maxCommissionStr,g=m.minCommissionStr,h=m.maxCommissionAmount,u=h!==m.minCommissionAmount,f={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+g+" - "+p,commissionRange:a,maxCommission:h,unit:r,maxCommissionStr:h>0?p:"",isMultiCommission:u};return i(i({},f),{compatibleCommissionText:u?f.commissionRangeText:f.commissionText,compatibleCommission:u?g+" - "+p:p})}},yUfZ:function(e,t,a){a.d(t,"a",function(){return u});var i=a("Fcif"),o=a("8B9M"),s=a("x5Yp"),n=a("2wjL"),r=a("7WUL"),l=a("lRMv"),d=a("YeA1"),{dmc:c}=Object(d.a)(),m="packages",p=Object(o.a)(),g="/"+m+"/shop/goods/tag-list/index",h="/"+m+"/shop/goods/all/index";function u(e,t,a){var o="",d=!1,c=!1,u=null,{alias:f,link_title:v="",link_url:y="",link_id:x,extra_data:b={}}=t,{banner_id:C}=a||{},S={};if(C&&(S.banner_id=C),"goods"===e&&f)o="/pages/goods/detail/index?alias="+f;else if("tag"===e){var w=f?{alias:f}:n.a.getAll(y);w.alias&&(o=g+"?alias="+w.alias+"&title="+encodeURIComponent(v),u={pageName:"GoodsTag",query:{alias:w.alias,title:v}})}else if("weappfeature"===e)o="/pages/home/feature/index?id="+x+"&title="+v;else if("feature"===e&&f)o="/pages/home/feature/index?alias="+f;else if("homepage"===e)d=!0,o="/pages/home/dashboard/index";else if("cart"===e)d=!0,o="/"+m+"/goods/cart/index";else if("usercenter"===e)d=!0,o="/pages/usercenter/dashboard/index",p.globalData.isRetailApp&&(o="/"+m+"/retail/usercenter/dashboard-v2/index");else if("allgoods"===e)o=h+"?title="+encodeURIComponent(v),u={pageName:"AllGoodsList",query:{title:v}};else if("pointsstore"===e)o="/"+m+"/ump/integral-store/index";else if("coupon"===e)o="/"+m+"/user/coupon/detail/index?id="+t.link_id+(7===t.coupon_type?"&type=promocard":"");else if("seckill"===e)o="/"+m+"/goods/seckill/index?alias="+f;else if("weapplink"===e&&"1"===b.link_type){var I;if("/"!==(o=b.my_weapp_link)[0]&&(o="/"+o),null!=(I=Object(l.o)())&&I.client_enter_shop_linkto_switch)try{var k=n.a.getAll(o)||{},{subKdtId:L,sub_kdt_id:O,kdtId:D,kdt_id:_}=k,T=L||O||D||_,P=p.getKdtId(),A=p.getHQKdtId();T&&+T!==P&&+T!==A&&(c=!0),Object(l.f)({text:"[wx] 自定义外链处理ReLaunch"})}catch(e){Object(l.f)({text:"[wx] 自定义外链处理有误",err:e})}var R=o.split("?")[0];if(r.a.indexOf(R)>-1&&(d=!0),0===(o=n.a.remove(o,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var M=n.a.getAll(o);if(M.weappSharePath){var N=decodeURIComponent(M.weappSharePath);N=n.a.remove(N,"shopAutoEnter"),M.weappSharePath=encodeURIComponent(N),o=n.a.add("/pages/common/blank-page/index",M)}}}else if("paidcolumn"===e)o="/"+m+"/paidcontent/column/index?alias="+f;else if("paidcontent"===e)o="/"+m+"/paidcontent/content/index?alias="+f;else if("mypaidcontent"===e)o="/"+m+"/paidcontent/list/index";else if("paidlive"===e)o="/"+m+"/paidcontent/live/index?alias="+f;else if("allcourse"===e)o="/"+m+"/edu/goods/list/index";else if("course"===e||"educourse"===e||"allofflinecourse"===e||"eduappointment"===e||"course_group"===e||"course_category"===e||"edumoments"===e)o="/"+m+"/edu/webview/index?targetUrl="+encodeURIComponent(y.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5"));else if("link"===e){var j=t.link_url;j&&/mp.weixin.qq.com\/s/.test(j)&&(o="/pages/common/webview-page/index?src="+encodeURIComponent(j))}else if("shopnote"===e)d=!0,o="/"+m+"/shop/shopnote/list/index";else if("calendar_checkin"===e)o="/"+m+"/shop/ump/sign-in/index";else if("zodiac"===e)o="/"+m+"/ump/new-lottery/casino/index?alias="+t.alias;else if(["guaguale","wheel","crazyguess"].includes(e)){var E="";null!=y&&y.includes("lottery")&&(E="LuckyLottery"),null!=y&&y.includes("cards")&&(E="Cards"),null!=y&&y.includes("zodiac")&&(E="Zodiac"),null!=y&&y.includes("crazy")&&(E="CrazyGuess"),E&&(u={pageName:E,query:Object(i.a)({alias:f},S)})}else if("shopnote_detail"===e)o="/"+m+"/shop/shopnote/detail/index?noteAlias="+t.alias;else if("mp_article"===e)o="/"+m+"/shop/shopnote/mparticle/detail/index?noteAlias="+t.alias;else if("hotellist"===e)o="/pages/common/webview-page/index?src="+encodeURIComponent(y);else if("recharge_center"===e)o="/pages/common/webview-page/index?src="+encodeURIComponent(y);else{if("red-package"===e)return wx.showRedPackage({url:y}),{};"member_code"===e?o="/"+m+"/member-code/index":"vipcenter"===e?o="/"+m+"/shop/levelcenter/free/index":"weapp_marketing_page"===e||"marketing_page"===e?o="/"+m+"/ext-marketing-page/index?id="+(b.id||""):"storelist"===e||"nearby_store_way"===e?o="/"+m+"/shop/physical-store/index":"goods_classify"===e&&(o="/pages/common/webview-page/index?src="+encodeURIComponent(y))}return Object(s.a)(a)||d||(o=n.a.add(o,a)),{url:o,isTab:d,isReLaunch:c,dmcExtra:u}}!function(){try{Promise.all([c.route.readRoute("AllGoodsList"),c.route.readRoute("GoodsTag")]).then(e=>{var[t,a]=e;h=t.path,g=a.path})}catch(e){}}()}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/goods/index.js'});require("packages/async-usecenter/components/showcase/goods/index.js");$gwx60_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_9 || [];
function gz$gwx60_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'showSkuAfterPrice']]])
Z([a,[3,'cap-goods-info__bottom cap-goods-info__bottom-'],[[7],[3,'layout']]])
Z([3,'cap-goods-info__price'])
Z([3,'cap-goods-info__price-wrap'])
Z([3,'cap-goods-info__symbol'])
Z([3,'main-bg'])
Z([3,'cap-goods-info__yuan'])
Z(z[5])
Z([3,'cap-goods-info__cent'])
Z(z[5])
Z([[7],[3,'showSkuAfterPrice']])
Z([[6],[[7],[3,'infoData']],[3,'showBuyBtn']])
Z([[6],[[7],[3,'goodsInfo']],[3,'alias']])
Z([3,'handleGoodsBuyClick'])
Z([3,'buy-button'])
Z([[7],[3,'buttonSize']])
Z([[7],[3,'buttonText']])
Z([[7],[3,'extraData']])
Z(z[14])
Z([1,false])
Z([1,3])
Z([[7],[3,'buttonType']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_9=true;
var x=['./packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_9_1()
var aRB=_v()
_(r,aRB)
if(_oz(z,0,e,s,gg)){aRB.wxVkey=1
}
var tSB=_n('view')
_rz(z,tSB,'class',1,e,s,gg)
var bUB=_n('view')
_rz(z,bUB,'class',2,e,s,gg)
var xWB=_n('view')
_rz(z,xWB,'class',3,e,s,gg)
var oXB=_mz(z,'a',['class',4,'color',1],[],e,s,gg)
_(xWB,oXB)
var fYB=_mz(z,'a',['class',6,'color',1],[],e,s,gg)
_(xWB,fYB)
var cZB=_mz(z,'a',['class',8,'color',1],[],e,s,gg)
_(xWB,cZB)
_(bUB,xWB)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,10,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
_(tSB,bUB)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,11,e,s,gg)){eTB.wxVkey=1
var h1B=_mz(z,'b',['alias',12,'bind:buy',1,'btnWrapClass',2,'buttonSize',3,'buttonText',4,'extraData',5,'id',6,'needWxAuth',7,'redirectType',8,'type',9],[],e,s,gg)
_(eTB,h1B)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
_(r,tSB)
aRB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'] = [$gwx60_XC_9, './packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml'] = $gwx60_XC_9( './packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js";define("packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("f2/x",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{Qwxn:function(t,e,i){e.a=Behavior({properties:{appId:String,goodsInfo:{type:Object,value:{}},infoData:{type:Object,value:{}},goodsIndex:Number,layout:{type:Number,value:0},sizeType:{type:Number,value:0},redirectType:{type:Number,value:1},extraData:{type:Object,value:{}},textStyleType:{type:Number,value:1},textAlignType:{type:String,value:"left"}}})},RLHe:function(t,e,i){var r=i("Fcif"),a=i("x5Yp"),s=i("GrZP"),o=i("Qwxn"),u=i("Xq7Z"),n=getApp();e.a=Behavior({behaviors:[o.a,s.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.initPriceInfo()}}},data:{buttonSize:""},attached(){this.initPriceInfo(),this.setData({buttonSize:this.computeBuyButtonSize()})},methods:{formatPrice(t){var{oldPrice:e,priceIsOriginStyle:i}=void 0===t?{}:t;return i||+e<1e4?e:(""+Math.round(+e/100)/100).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1")},computeShowBuyButton(){var{infoData:{showBuyButton:t=!1}={},isPaidContent:e=!1}=this.data;return t&&!e},isOriginPriceStyle(){var{layout:t=u.f.BIG,goodsIndex:e,goodsInfo:i={}}=this.data;if(!i.price)return!0;var r=""+i.price,{infoData:a={}}=this.data,s=this.computeShowBuyButton(),o=[1,2,5,6].indexOf(a.buyButtonType)>-1,n=r.replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1").length,h=(!s||o)&&n<10;return-1!==[u.f.BIG,u.f.LIST].indexOf(t)||u.f.HYBRID===t&&e%3==0||u.f.HYBRID===t&&-1!==[1,2].indexOf(e%3)&&h||u.f.SMALL===t&&h},computeSalePrice(){var{goodsInfo:t={}}=this.data;if(!t.price)return 0;var e=this.isOriginPriceStyle(),i=(""+t.price).replace(/(\d+)\.0+$/,"$1").replace(/(\d+\.\d)0+$/,"$1");return this.formatPrice({oldPrice:i,priceIsOriginStyle:e})},computeContainerClass(){var t=this.computeBuyButtonSize(),{layout:e,infoData:i={}}=this.data,{showPrice:r,showBuyButton:a,textAlignType:s}=i,o=["has-price-"+ +r,"has-btn-"+ +a,"size--"+t,""+u.g[e]];return e!==u.f.LIST&&o.push(s),o},computeBuyButtonSize(){var{layout:t}=this.data;return t===u.f.THREE||t===u.f.SWIPE?u.a.SMALL:u.a.BIG},computeIsPromotion(){var{layout:t,sizeType:e}=this.data;return t===u.f.SMALL&&e===u.j.PROMOTION},handleGoodsBuyClick(){var t,e,i,{goodsInfo:s}=this.data,{loggerParams:o={},extraInfo:u={}}=s,h=(null==(t=n.logger)||null==(e=t.options)||null==(i=e.user)?void 0:i.uuid)||"";if(!Object(a.a)(o)){var d=u.slg||"0";this.ensureAppLogger("click_buy",Object(r.a)({},o,{slg:d,uuid:h}))}this.triggerEvent("buy",s)}}})},"f2/x":function(t,e,i){i.r(e);var r=i("RLHe"),a={0:4,1:3,2:8},s={0:"购买",1:"立即购买",2:"立即购买"};Component({behaviors:[r.a],properties:{goodsInfo:{type:Object,value:{},observer(){this.initPriceInfo()}}},data:{yuan:0,cent:"00",skuContent:""},attached(){this.initData()},methods:{initData(){var{infoData:{buyBtnType:t}}=this.data;this.setData({buttonType:a[t],buttonText:s[t],showSkuAfterPrice:this.getShowSkuAfterPrice()})},initPriceInfo(){var{skus:t=[]}=this.data.goodsInfo,e="",i=["0","00"],r="00",a="";t&&t.length>0&&(e=t.reduce((t,e)=>+t.price<+e.price?t:e)),e&&(i=(""+(+e.price||0)/100).split("."),a=e.description||"",0===this.data.layout&&(a="（ "+a+" ）"));var s=i[0];i[1]&&(1===i[1].length&&(r=i[1]+"0"),r=i[1]),this.setData({yuan:s,cent:r,skuContent:a})},getShowSkuAfterPrice(){return"small"!==this.data.buttonSize||3===this.data.layout&&!this.infoData.showTitle},calcSkuWidth(){if(this.$refs.infoWrap){var t=this.$refs.infoWrap.offsetWidth,e=this.$refs.price.offsetWidth,i=this.$refs.buyBtn?this.$refs.buyBtn.offsetWidth:0;if("big"===this.type){var r=t-e-i-40,a=this.$refs.sku.offsetWidth;this.skuWidth=Math.min(a,r)}else"list"===this.type?this.skuWidth=t-i-10:"small"===this.type&&(!this.showTitle&&this.showBuyBtn?this.skuWidth=t-i-30:this.showBuyBtn||this.showTitle?this.skuWidth=t-20:this.skuWidth=t-e-25)}},handleGoodsBuyClick(){var{goodsInfo:t}=this.data;this.triggerEvent("buy",t)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js'});require("packages/async-usecenter/components/showcase/period-buy/components/goods-item-price/index.js");$gwx60_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_10 || [];
function gz$gwx60_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_10=true;
var x=['./packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'] = [$gwx60_XC_10, './packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml'] = $gwx60_XC_10( './packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js";define("packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
var r=require("~/r");r("rZj8",{rZj8:function(r,n){Component({})}});
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js'});require("packages/async-usecenter/components/showcase/period-buy/components/goods-item-tag-info/index.js");$gwx60_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_11 || [];
function gz$gwx60_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoaded']])
Z([[7],[3,'appId']])
Z([3,'handleGoodsBuyClick'])
Z(z[2])
Z([3,'b'])
Z([3,'c'])
Z([3,'cap-goods-layout'])
Z([[6],[[7],[3,'periodbuyData']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'periodbuyData']],[3,'imageRatio']])
Z([[7],[3,'infoData']])
Z([[6],[[7],[3,'periodbuyData']],[3,'isShowViewMore']])
Z([[6],[[7],[3,'periodbuyData']],[3,'layout']])
Z([[6],[[7],[3,'periodbuyData']],[3,'goodsList']])
Z([3,'/packages/ump/periodbuy-list/index'])
Z([1,3])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_11=true;
var x=['./packages/async-usecenter/components/showcase/period-buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_11_1()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
var l5B=_mz(z,'a',['appId',1,'bind:buy',1,'bind:item-click',2,'id',5,'imageFillStyle',6,'imageRatio',7,'infoData',8,'isShowMore',9,'layout',10,'list',11,'moreUrl',12,'redirectType',13],['wx-goods-item-price',3,'wx-goods-item-tag-info',4],e,s,gg)
_(o4B,l5B)
}
o4B.wxXCkey=1
o4B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/index.wxml'] = [$gwx60_XC_11, './packages/async-usecenter/components/showcase/period-buy/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/period-buy/index.wxml'] = $gwx60_XC_11( './packages/async-usecenter/components/showcase/period-buy/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/period-buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/period-buy/index.js";define("packages/async-usecenter/components/showcase/period-buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("UP/f",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"UP/f":function(t,o,e){e.r(o);var a=e("Fcif"),i=e("l3jX"),s=e.n(i),d=e("lZq6"),r=e("GXW/"),n=e("HTrZ"),u=e("8B9M"),g=e("GFa9"),c=e("2wjL"),{new2captain:l}=s.a,h=Object(u.a)(),m={0:0,1:1,2:3};Component({behaviors:[d.a,r.a],properties:{list:{type:Array,value:[],observer(t){this.computedPeriodBuyData({list:t,count:0})}}},data:()=>({isLoaded:!1,periodbuyInfo:{},infoData:{},goodsList:[]}),attached(){this.initData()},methods:{initData(){var{componentData:t}=this.data,{goods_num:o,activity_ids:e,goods_source:a,order_rule:i,hide_goods_end:s,show_title:d,show_buy_btn:r,buy_btn_type:u,is_async:g,show_desc:c}=t;this.setData({infoData:{showTitle:1==+d,showBuyBtn:1==+r,buyBtnType:+u,showPrice:!0,showSubTitle:1==+c}}),g||(e&&e.length||0==+a)&&Object(n.a)({kdtId:h.getKdtId(),goodsNum:o,activityIds:e.join(","),goodsSource:a,orderRule:i,hideSoldOutGoods:s||1}).then(t=>{this.computedPeriodBuyData(t)}).catch(()=>{this.computedPeriodBuyData({list:[]})})},computedPeriodBuyData(t){var{list:o}=t,{componentData:e}=this.data,{size:i,goods_num:s,goods:d}=this.data.componentData,r=0===s?8:Math.min(s,8),n=l(Object(a.a)({},e,{goods:o.length>0?o:d}));n.goodsList=n.goodsList.map((t,o)=>{t.goodsInfo;var e=this.getBannerId(o+1);return t.goodsInfo&&(t.goodsInfo.loggerParams=Object(a.a)({goods_id:t.id,banner_id:e,item_type:"goods",item_id:t.id+"",component:"period_buy"},this.getComponentLoggerExtraParams())),Object(a.a)({},t.goodsInfo,{imageUrl:t.goodsInfo&&t.goodsInfo.attachmentUrl||"",title:t.title,skus:t.skus,subTitle:t.description})}),n.layout=m[i],n.imageRatio=0===n.layout?0:1,this.setData({isLoaded:!0,periodbuyData:n,isShowViewMore:n.isShowViewMore&&t.count>r})},handleGoodsBuyClick(t){var{detail:{alias:o="",loggerParams:{banner_id:e=""}}}=t,i=c.a.add("/pages/goods/detail/index",Object(a.a)({alias:o,banner_id:e},this.getComponentLoggerExtraParams()));g.a.navigate({url:i})}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/period-buy/index.js'});require("packages/async-usecenter/components/showcase/period-buy/index.js");$gwx60_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_12 || [];
function gz$gwx60_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_12=true;
var x=['./packages/async-usecenter/components/showcase/rich-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_12_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.wxml'] = [$gwx60_XC_12, './packages/async-usecenter/components/showcase/rich-text/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/rich-text/index.wxml'] = $gwx60_XC_12( './packages/async-usecenter/components/showcase/rich-text/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/rich-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/rich-text/index.js";define("packages/async-usecenter/components/showcase/rich-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("2r8U",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"2r8U":function(e,t,a){a.r(t);var s=a("Fcif"),r=a("lZq6"),n=a("AxDv"),i=a("KLQK"),c=[];function o(e,t){var a=Array.isArray(t)?t:[t||""];return a.push(e),a.join(" ")}function v(e){var t=n.a[e.tag]||e.tag;return Object(s.a)({},e,{tag:t,nodes:(e.nodes||[]).map(v)})}Component({behaviors:[r.a],properties:{componentData:{type:Object,value:{},observer(e){e&&this.htmlHandler(e.content)}}},data:{nodes:[],showCanvas:!1},methods:{htmlHandler(e){var t=[],a=e.replace(/<a class="video-link".*?\/a>/g,"").replace(/(<svg .*?\/svg>)/g,e=>"<svg src=\""+encodeURI(e)+"\"></svg>").replace(/<(canvas|audio|iframe) .*?\/\1>/g,""),r=(Object(i.a)(a,this.data.canvasId).nodes||[]).map(v).map(e=>function e(t,a){var{attr:r={},index:i}=t;if("element"===t.node){if("svg"===t.tag){var{src:c,style:v,svgItem:d}=function(e){var t="",a="";t=e.indexOf("http://www.w3.org")<0?e.replace(/<svg(.*?)>/,(e,t)=>"<svg xmlns=\"http://www.w3.org/2000/svg\" "+t+">"):e.replace(/\s+.*?http:\/\/www\.w3\.org.*?\s+/," xmlns=\"http://www.w3.org/2000/svg\" ");t=t.replace(/<svg(.*?)\s+style=('|")(.*?)\2/g,(e,t,s,r)=>(a=r,"<svg "+t+" "));var s="data:image/svg+xml;utf8,"+encodeURI(t),r={};t.replace(/<svg(.*?)\s+viewbox=('|")(.*?)\2/g,(e,t,a,n)=>{var[,,i,c]=n.split(" ");r={src:s,width:i,height:c}});var n=r.width&&"number"==typeof+r&&r.height&&"number"==typeof+r.height;return{src:n?"":s,svgItem:n?r:null,style:a}}(decodeURI(r.src));return Array.isArray(a)&&a.push(Object(s.a)({},d,{index:i})),{type:"node",name:"img",attrs:Object(s.a)({},r,{src:c,style:v})}}return{type:"node",name:t.tag,attrs:Object(s.a)({},r,{class:o(t.tag,r.class),style:(h=t.tag,g=t.styleStr||"",(n.b[h]||"")+(g||""))}),children:(t.nodes||[]).map(t=>e(t,a))}}if("text"===t.node)return{type:"text",text:t.text};var h,g;return{}}(e,t));this.setData({nodes:r,showCanvas:!!t.length},()=>{t.length&&this.drawSvgImages(t)})},drawSvgImages(e){e.reduce((e,t)=>e.then(this.svgDrawerPromise.bind(this,t)),Promise.resolve()).then(()=>{this.setSvgImages(()=>{this.setData({showCanvas:!1})})}).catch(e=>{})},svgDrawerPromise(e){var{width:t,height:a,src:s}=e;return new Promise((r,n)=>{var i=wx.createCanvasContext(this.data.canvasId,this);i.drawImage(s,0,0,t,a),i.draw(!1,()=>{wx.canvasToTempFilePath({x:0,y:0,width:t,height:a,canvasId:this.data.canvasId,success:t=>{c.push({src:t.tempFilePath,index:e.index}),r()},fail:n},this)})})},setSvgImages(e){var t=this.data.nodes;c.forEach(e=>{var{index:a,src:s}=e,r=a.split(".").reduce((e,t)=>"object"==typeof e&&Array.isArray(e.children)?e.children[t]:e[t],t);"object"==typeof r&&"object"==typeof r.attrs&&(r.attrs.src=s)}),this.setData({nodes:t},e)},canvasErrorCallback(e){}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/rich-text/index.js'});require("packages/async-usecenter/components/showcase/rich-text/index.js");$gwx60_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_13 || [];
function gz$gwx60_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSearchComponent']])
Z([3,'search_handleScanIconClick'])
Z([3,'search_handleSwipeChange'])
Z([3,'search_handleSearchBarTap'])
Z([[7],[3,'borderMethodStyle']])
Z([[7],[3,'borderStyleColor']])
Z([[7],[3,'borderStyleHeight']])
Z([3,'component-search'])
Z([[7],[3,'hotSearchKeys']])
Z([[7],[3,'positionShowMethod']])
Z([[7],[3,'positionType']])
Z([1,2000])
Z([[2,'&&'],[[7],[3,'hotSearchKeys']],[[2,'>'],[[6],[[7],[3,'hotSearchKeys']],[3,'length']],[1,1]]])
Z([[7],[3,'searchBg']])
Z([[7],[3,'showScan']])
Z([[7],[3,'textAlignMethod']])
Z([[7],[3,'textColor']])
Z([[7],[3,'zIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_13=true;
var x=['./packages/async-usecenter/components/showcase/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_13_1()
var e8B=_v()
_(r,e8B)
if(_oz(z,0,e,s,gg)){e8B.wxVkey=1
var b9B=_mz(z,'a',['bind:scan-icon-click',1,'bind:swipe-change',1,'bindtap',2,'borderMethodStyle',3,'borderStyleColor',4,'borderStyleHeight',5,'class',6,'hotSearchKeys',7,'positionShowMethod',8,'positionType',9,'scrollInterval',10,'scrollWords',11,'searchBg',12,'showScan',13,'textAlignMethod',14,'textColor',15,'zIndex',16],[],e,s,gg)
_(e8B,b9B)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/search/index.wxml'] = [$gwx60_XC_13, './packages/async-usecenter/components/showcase/search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/search/index.wxml'] = $gwx60_XC_13( './packages/async-usecenter/components/showcase/search/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/search/index.js";define("packages/async-usecenter/components/showcase/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("p0d3",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{j02o:function(e,t,a){a.d(t,"a",function(){return h});var o=a("hHpg"),r=a("YeA1"),s=getApp();function h(){wx.scanCode({onlyFromCamera:!0,scanType:"barCode",success:e=>{var t,{result:a}=e;(t={barcode:a},s.request({path:"/wsctrade/scancodebuy/goodsquery/list-by-barcode.json",query:t}).catch(e=>{var{msg:t}=e;Object(o.a)(t)})).then(function(e){void 0===e&&(e={});var{successList:t=[]}=e,s=t[0];0===t.length?Object(o.a)("商品条码未录入，请联系营业员"):t.length>1?Object(r.a)().dmc.navigate("Search",{q:a,searchType:2}):Object(r.a)().dmc.navigate("GoodsDetail",{alias:s.alias})})}})}},p0d3:function(e,t,a){a.r(t);var o=a("taYb"),r=a("j02o"),s=a("2wjL"),h=a("GXW/"),c=a("V6ql");Component({behaviors:[h.a],options:{addGlobalClass:!0},properties:{componentData:{type:Object,value:{}},alias:{type:String,value:null}},data:{showSearch:!1,focus:!1,searchText:"",hotSearchKeys:[],placeholder:"搜索商品",borderStyleColor:"",borderStyleHeight:40,searchBg:"",textColor:"",borderMethodStyle:"rect",positionType:0,textAlignMethod:0,positionShowMethod:0,showSearchComponent:!0,historyList:[],showHistory:!0,zIndex:110,showScan:!1},attached(){var e=o.a.toCamelCase(this.data.componentData);c.a.getHotWords().then(t=>{var{chosenWords:a=[],normalWords:o=[],isCover:r=0}=t||{};this.useSearchPageConfig=r;var s=this.useSearchPageConfig?a.concat(o):e.hotSearchKeys;this.setData({hotSearchKeys:s}),this.currentWords=s&&s[0]}),this.setData({placeholder:e.hotSearchKeys.length?e.hotSearchKeys[0]:"搜索商品",borderStyleColor:e.borderStyleColor,borderStyleHeight:e.borderStyleHeight,searchBg:e.color,textColor:e.textColor,borderMethodStyle:0==+e.borderStyleMethod?"rect":"circle",positionType:e.positionType,textAlignMethod:e.textAlignMethod,positionShowMethod:e.positionShowMethod,showSearchComponent:!!e.showSearchComponent,showHistory:void 0===e.showHistory||e.showHistory,zIndex:e.zIndex||110,showScan:!!e.showScan})},methods:{search_handleSearchBarTap(){var{hotSearchKeys:e=[]}=this.data,t=this.getBannerId(),a={et:"click",ei:"click_search",en:"点击搜索",params:{has_hot_search_keys:Number(e.length>0),banner_id:t,s_type:"search",template_alias:this.data.alias}};this.ensureAppLogger("logger",a);var o={keepWords:this.currentWords||"",banner_id:t};this.useSearchPageConfig||(o.oldHots=this.data.hotSearchKeys),wx.navigateTo({url:s.a.add("/packages/shop/search-page/index",o)})},search_handleSwipeChange(e){var{detail:t}=e.detail;this.currentWords=this.data.hotSearchKeys[t.current]||""},search_handleScanIconClick(){Object(r.a)()}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/search/index.js'});require("packages/async-usecenter/components/showcase/search/index.js");$gwx60_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_14 || [];
function gz$gwx60_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'c-title '],[[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,1]],[1,'c-title--wx'],[1,'']],[3,' '],[[7],[3,'titleClass']]])
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,0]],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'backgroundColor']]],[1,';']],[1,'']],[3,' text-align: '],[[7],[3,'showMethodStyle']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,0]],[[6],[[7],[3,'link']],[3,'title']]])
Z([[7],[3,'appId']])
Z([3,'handleContactBack'])
Z([3,'handleNavigate'])
Z([3,'c-title__link'])
Z([3,'link'])
Z([[7],[3,'extraData']])
Z([[7],[3,'linkType']])
Z([[7],[3,'path']])
Z([[7],[3,'shortLink']])
Z([[7],[3,'useShortLink']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,0]],[[7],[3,'subTitle']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'||'],[[2,'||'],[[7],[3,'wxDate']],[[7],[3,'wxAuthor']]],[[6],[[7],[3,'weappLinkData']],[3,'title']]]])
Z([[6],[[7],[3,'weappLinkData']],[3,'isShow']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'wx'])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_14=true;
var x=['./packages/async-usecenter/components/showcase/title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_14_1()
var xAC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,2,e,s,gg)){oBC.wxVkey=1
var hEC=_mz(z,'a',['appId',3,'bind:contactback',1,'bind:navigate',2,'customClass',3,'data-type',4,'im',5,'linkType',6,'path',7,'shortLink',8,'useShortLink',9],[],e,s,gg)
_(oBC,hEC)
}
var fCC=_v()
_(xAC,fCC)
if(_oz(z,13,e,s,gg)){fCC.wxVkey=1
}
var cDC=_v()
_(xAC,cDC)
if(_oz(z,14,e,s,gg)){cDC.wxVkey=1
var oFC=_v()
_(cDC,oFC)
if(_oz(z,15,e,s,gg)){oFC.wxVkey=1
var cGC=_mz(z,'a',['appId',16,'bind:contactback',1,'bind:navigate',2,'customClass',3,'data-type',4,'im',5,'linkType',6,'path',7,'shortLink',8,'useShortLink',9],[],e,s,gg)
_(oFC,cGC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
}
oBC.wxXCkey=1
oBC.wxXCkey=3
fCC.wxXCkey=1
cDC.wxXCkey=1
cDC.wxXCkey=3
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/title/index.wxml'] = [$gwx60_XC_14, './packages/async-usecenter/components/showcase/title/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/title/index.wxml'] = $gwx60_XC_14( './packages/async-usecenter/components/showcase/title/index.wxml' );
	;__wxRoute = "packages/async-usecenter/components/showcase/title/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/components/showcase/title/index.js";define("packages/async-usecenter/components/showcase/title/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("tCCd",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"94yW":function(t,e,a){a.d(e,"a",function(){return i});a("taYb"),a("7WUL");function i(t){var{extraData:e={}}=t;return{linkType:"weapplink"===t.linkType&&2==e.linkType?"otherWeapp":t.linkType||"",appId:e.otherWeappAppid||"",path:e.otherWeappLink||"",useShortLink:+e.useShortLink||0,shortLink:e.shortLink||""}}},tCCd:function(t,e,a){a.r(e);var i=a("Fcif"),r=a("taYb"),n=a("lZq6"),l=a("GXW/"),s=a("94yW"),o={0:"left",1:"center",2:"right"};Component({behaviors:[n.a,l.a],data:{showMethodStyle:"left",titleClass:"",weappLinkData:{title:"",url:"",isShow:!1}},attached(){var{componentData:t}=this.properties,e=r.a.toCamelCase(t),{link:a={},wxLink:n={},titleTemplate:l=0,title:h,subTitle:p,backgroundColor:k="#fff",wxDate:c="",wxAuthor:u="",wxLinkTitle:d="",showMethod:f}=e,w=0==+l?a:n,{weappLinkData:b={}}=this.data,{title:L="",link_url:x=""}=n;b.title=d||L,b.url=x,b.isShow=!(!b.title&&!b.url),this.setData(Object(i.a)({},Object(s.a)(w),{titleClass:1==+l||["#fff","#ffffff"].indexOf(k)>-1?"sc-title--no-line":"",showMethodStyle:o[+f],type:l,title:h,subTitle:p,backgroundColor:k,link:a,wxDate:c,wxAuthor:u,wxLink:n,weappLinkData:b}))},methods:{handleNavigate(t){var e={banner_id:this.getBannerId()},{type:a}=t.currentTarget.dataset,r={};switch(a){case"link":r=this.data.link;break;case"wx":r=this.data.wxLink;}this.triggerEvent("jumpToLink",Object(i.a)({},r,{extra:e}))},handleContactBack(t){var{detail:e={}}=t;this.triggerEvent("contactback",e)}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-usecenter/components/showcase/title/index.js'});require("packages/async-usecenter/components/showcase/title/index.js");$gwx60_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_15 || [];
function gz$gwx60_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_15=true;
var x=['./packages/async-usecenter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/index.wxml'] = [$gwx60_XC_15, './packages/async-usecenter/index.wxml'];else __wxAppCode__['packages/async-usecenter/index.wxml'] = $gwx60_XC_15( './packages/async-usecenter/index.wxml' );
	;__wxRoute = "packages/async-usecenter/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-usecenter/index.js";define("packages/async-usecenter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
Page({})
},{isPage:true,isComponent:true,currentFile:'packages/async-usecenter/index.js'});require("packages/async-usecenter/index.js");