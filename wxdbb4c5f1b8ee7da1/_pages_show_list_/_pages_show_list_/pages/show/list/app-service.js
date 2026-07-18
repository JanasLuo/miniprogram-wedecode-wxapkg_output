var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/show/list/component/art-count-down/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/artistList-v2/index.json'] = {"component":true,"usingComponents":{"art-count-down":"../art-count-down/index"}};
		__wxAppCode__['pages/show/list/component/artistList/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/calendar/index.json'] = {"component":true,"usingComponents":{"month":"./month/index"}};
		__wxAppCode__['pages/show/list/component/calendar/month/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/cardProject/index.json'] = {"usingComponents":{"count-down-time":"../count-down-time/index","tag-item":"/pages/show/components/tag-item/index"},"component":true};
		__wxAppCode__['pages/show/list/component/componentPosition/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/count-down-time/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/goodReads/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/info/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/must-see-shows/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/preferentialFloor/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/show-count-down/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/show-item/index.json'] = {"usingComponents":{"star":"/pages/show/components/star/index","group-info":"/pages/show/components/group-info/index","artist-row":"/pages/show/components/artist-row/index","show-count-down":"../show-count-down/index"},"component":true};
		__wxAppCode__['pages/show/list/component/sticky/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/tab/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/show/list/component/tabs/index.json'] = {"component":true,"usingComponents":{"van-info":"../info/index","van-sticky":"../sticky/index"}};
		__wxAppCode__['pages/show/list/index.json'] = {"navigationBarTitleText":"演出列表","styleIsolation":"shared","usingComponents":{"banner":"../components/ad-banner/index","show-item":"./component/show-item/index","component-position":"./component/componentPosition/index","card-project":"./component/cardProject/index","preferential-floor":"./component/preferentialFloor/index","artist-list":"./component/artistList/index","good-reads":"./component/goodReads/index","calendar":"./component/calendar/index","brand":"../components/brand/index","count-time":"/pages/show/components/count-time/index","count-down-time":"./component/count-down-time/index","tag-item":"/pages/show/components/tag-item/index","van-tab":"./component/tab/index","van-tabs":"./component/tabs/index","artist-list-v2":"./component/artistList-v2/index","must-see-shows":"./component/must-see-shows/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/show/list/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15 || [];
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={"m_./pages/show/list/index.wxml:city_tools":np_12,"p_./pages/show/list/component/calendar/index.wxs":np_0,"p_./pages/show/list/component/calendar/month/index.wxs":np_1,"p_./pages/show/list/component/calendar/utils/utils.wxs":np_2,"p_./pages/show/list/component/sticky/index.wxs":np_3,"p_./pages/show/list/component/tabs/index.wxs":np_4,"p_./pages/show/list/component/wxs/add-unit.wxs":np_5,"p_./pages/show/list/component/wxs/array.wxs":np_6,"p_./pages/show/list/component/wxs/bem.wxs":np_7,"p_./pages/show/list/component/wxs/memoize.wxs":np_8,"p_./pages/show/list/component/wxs/object.wxs":np_9,"p_./pages/show/list/component/wxs/style.wxs":np_10,"p_./pages/show/list/component/wxs/utils.wxs":np_11,"p_./pages/show/list/index.wxs":np_13,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/show/list/component/artistList/index.wxml']={};
f_['./pages/show/list/component/artistList/index.wxml']['Computed'] =f_['./pages/show/list/index.wxs'] || nv_require("p_./pages/show/list/index.wxs");
f_['./pages/show/list/component/artistList/index.wxml']['Computed']();

f_['./pages/show/list/component/calendar/index.wxml']={};
f_['./pages/show/list/component/calendar/index.wxml']['computed'] =f_['./pages/show/list/component/calendar/index.wxs'] || nv_require("p_./pages/show/list/component/calendar/index.wxs");
f_['./pages/show/list/component/calendar/index.wxml']['computed']();

f_['./pages/show/list/component/calendar/index.wxs'] = nv_require("p_./pages/show/list/component/calendar/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_utils = nv_require('p_./pages/show/list/component/calendar/utils/utils.wxs')();function nv_getMonths(nv_minDate,nv_maxDate){var nv_months = [];var nv_cursor = nv_getDate(nv_minDate);nv_cursor.nv_setDate(1);do{nv_months.nv_push(nv_cursor.nv_getTime());nv_cursor.nv_setMonth(nv_cursor.nv_getMonth() + 1)}while(nv_utils.nv_compareMonth(nv_cursor,nv_getDate(nv_maxDate)) !== 1);;return(nv_months)};function nv_getWeekDays(nv_firstDayOfWeek){var nv_weekdays = ['日','一','二','三','四','五','六'];return(nv_weekdays.nv_slice(nv_firstDayOfWeek,7).nv_concat(nv_weekdays.nv_slice(0,nv_firstDayOfWeek)))};nv_module.nv_exports = ({nv_getMonths:nv_getMonths,nv_getWeekDays:nv_getWeekDays,});return nv_module.nv_exports;}

f_['./pages/show/list/component/calendar/month/index.wxml']={};
f_['./pages/show/list/component/calendar/month/index.wxml']['monthComputed'] =f_['./pages/show/list/component/calendar/month/index.wxs'] || nv_require("p_./pages/show/list/component/calendar/month/index.wxs");
f_['./pages/show/list/component/calendar/month/index.wxml']['monthComputed']();

f_['./pages/show/list/component/calendar/month/index.wxs'] = nv_require("p_./pages/show/list/component/calendar/month/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_getOffset(nv_date,nv_firstDayOfWeek){if (!nv_date)return(0);;nv_date = nv_getDate(nv_date);var nv_realDay = nv_date.nv_getDay();return((nv_realDay + 7 - nv_firstDayOfWeek) % 7)};function nv_formatMonthTitle(nv_date){nv_date = nv_getDate(nv_date);return(nv_date.nv_getFullYear() + '年' + (nv_date.nv_getMonth() + 1) + '月')};nv_module.nv_exports = ({nv_getOffset:nv_getOffset,nv_formatMonthTitle:nv_formatMonthTitle,});return nv_module.nv_exports;}

f_['./pages/show/list/component/calendar/utils/utils.wxs'] = nv_require("p_./pages/show/list/component/calendar/utils/utils.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_getMonthEndDay(nv_year,nv_month){return(32 - nv_getDate(nv_year,nv_month - 1,32).nv_getDate())};function nv_compareMonth(nv_date1,nv_date2){nv_date1 = nv_getDate(nv_date1);nv_date2 = nv_getDate(nv_date2);var nv_year1 = nv_date1.nv_getFullYear();var nv_year2 = nv_date2.nv_getFullYear();var nv_month1 = nv_date1.nv_getMonth();var nv_month2 = nv_date2.nv_getMonth();if (nv_year1 === nv_year2){return(nv_month1 === nv_month2 ? 0:nv_month1 > nv_month2 ? 1:-1)};return(nv_year1 > nv_year2 ? 1:-1)};nv_module.nv_exports = ({nv_getMonthEndDay:nv_getMonthEndDay,nv_compareMonth:nv_compareMonth,});return nv_module.nv_exports;}

f_['./pages/show/list/component/info/index.wxml']={};
f_['./pages/show/list/component/info/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/info/index.wxml']['utils']();

f_['./pages/show/list/component/preferentialFloor/index.wxml']={};
f_['./pages/show/list/component/preferentialFloor/index.wxml']['Computed'] =f_['./pages/show/list/index.wxs'] || nv_require("p_./pages/show/list/index.wxs");
f_['./pages/show/list/component/preferentialFloor/index.wxml']['Computed']();

f_['./pages/show/list/component/sticky/index.wxml']={};
f_['./pages/show/list/component/sticky/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/sticky/index.wxml']['utils']();
f_['./pages/show/list/component/sticky/index.wxml']['computed'] =f_['./pages/show/list/component/sticky/index.wxs'] || nv_require("p_./pages/show/list/component/sticky/index.wxs");
f_['./pages/show/list/component/sticky/index.wxml']['computed']();

f_['./pages/show/list/component/sticky/index.wxs'] = nv_require("p_./pages/show/list/component/sticky/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require('p_./pages/show/list/component/wxs/style.wxs')();var nv_addUnit = nv_require('p_./pages/show/list/component/wxs/add-unit.wxs')();function nv_wrapStyle(nv_data){return(nv_style(({nv_transform:nv_data.nv_transform ? 'translate3d(0, ' + nv_data.nv_transform + 'px, 0)':'',nv_top:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_offsetTop):'','nv_z-index':nv_data.nv_zIndex,})))};function nv_containerStyle(nv_data){return(nv_style(({nv_height:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_height):'','nv_z-index':nv_data.nv_zIndex,})))};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./pages/show/list/component/tab/index.wxml']={};
f_['./pages/show/list/component/tab/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/tab/index.wxml']['utils']();

f_['./pages/show/list/component/tabs/index.wxml']={};
f_['./pages/show/list/component/tabs/index.wxml']['utils'] =f_['./pages/show/list/component/wxs/utils.wxs'] || nv_require("p_./pages/show/list/component/wxs/utils.wxs");
f_['./pages/show/list/component/tabs/index.wxml']['utils']();
f_['./pages/show/list/component/tabs/index.wxml']['computed'] =f_['./pages/show/list/component/tabs/index.wxs'] || nv_require("p_./pages/show/list/component/tabs/index.wxs");
f_['./pages/show/list/component/tabs/index.wxml']['computed']();

f_['./pages/show/list/component/tabs/index.wxs'] = nv_require("p_./pages/show/list/component/tabs/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_utils = nv_require('p_./pages/show/list/component/wxs/utils.wxs')();var nv_style = nv_require('p_./pages/show/list/component/wxs/style.wxs')();function nv_tabClass(nv_active,nv_ellipsis){var nv_classes = ['tab-class'];if (nv_active){nv_classes.nv_push('tab-active-class')};if (nv_ellipsis){nv_classes.nv_push('van-ellipsis')};return(nv_classes.nv_join(' '))};function nv_tabStyle(nv_data){var nv_titleColor = nv_data.nv_active ? nv_data.nv_titleActiveColor:nv_data.nv_titleInactiveColor;var nv_ellipsis = nv_data.nv_scrollable && nv_data.nv_ellipsis;if (nv_data.nv_type === 'card'){return(nv_style(({'nv_border-color':nv_data.nv_color,'nv_background-color':!nv_data.nv_disabled && nv_data.nv_active ? nv_data.nv_color:null,nv_color:nv_titleColor || (!nv_data.nv_disabled && !nv_data.nv_active ? nv_data.nv_color:null),'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};return(nv_style(({nv_color:nv_titleColor,'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};function nv_navStyle(nv_color,nv_type){return(nv_style(({'nv_border-color':nv_type === 'card' && nv_color ? nv_color:null,})))};function nv_trackStyle(nv_data){if (!nv_data.nv_animated){return('')};return(nv_style(({nv_left:-100 * nv_data.nv_currentIndex + '%','nv_transition-duration':nv_data.nv_duration + 's','nv_-webkit-transition-duration':nv_data.nv_duration + 's',})))};function nv_lineStyle(nv_data){return(nv_style(({nv_width:nv_utils.nv_addUnit(nv_data.nv_lineWidth),nv_transform:'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_-webkit-transform':'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_background-color':nv_data.nv_color,nv_height:nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_border-radius':nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,'nv_-webkit-transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,})))};nv_module.nv_exports = ({nv_tabClass:nv_tabClass,nv_tabStyle:nv_tabStyle,nv_trackStyle:nv_trackStyle,nv_lineStyle:nv_lineStyle,nv_navStyle:nv_navStyle,});return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/add-unit.wxs'] = nv_require("p_./pages/show/list/component/wxs/add-unit.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('^-?\x5cd+(\x5c.\x5cd+)?$');function nv_addUnit(nv_value){if (nv_value == null){return(undefined)};return(nv_REGEXP.nv_test('' + nv_value) ? nv_value + 'px':nv_value)};nv_module.nv_exports = nv_addUnit;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/array.wxs'] = nv_require("p_./pages/show/list/component/wxs/array.wxs");
function np_6(){var nv_module={nv_exports:{}};function nv_isArray(nv_array){return(nv_array && nv_array.nv_constructor === 'Array')};nv_module.nv_exports.nv_isArray = nv_isArray;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/bem.wxs'] = nv_require("p_./pages/show/list/component/wxs/bem.wxs");
function np_7(){var nv_module={nv_exports:{}};var nv_array = nv_require('p_./pages/show/list/component/wxs/array.wxs')();var nv_object = nv_require('p_./pages/show/list/component/wxs/object.wxs')();var nv_PREFIX = 'van-';function nv_join(nv_name,nv_mods){nv_name = nv_PREFIX + nv_name;nv_mods = nv_mods.nv_map((function (nv_mod){return(nv_name + '--' + nv_mod)}));nv_mods.nv_unshift(nv_name);return(nv_mods.nv_join(' '))};function nv_traversing(nv_mods,nv_conf){if (!nv_conf){return};if (typeof nv_conf === 'string' || typeof nv_conf === 'number'){nv_mods.nv_push(nv_conf)} else if (nv_array.nv_isArray(nv_conf)){nv_conf.nv_forEach((function (nv_item){nv_traversing(nv_mods,nv_item)}))} else if (typeof nv_conf === 'object'){nv_object.nv_keys(nv_conf).nv_forEach((function (nv_key){nv_conf[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] && nv_mods.nv_push(nv_key)}))}};function nv_bem(nv_name,nv_conf){var nv_mods = [];nv_traversing(nv_mods,nv_conf);return(nv_join(nv_name,nv_mods))};nv_module.nv_exports = nv_bem;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/memoize.wxs'] = nv_require("p_./pages/show/list/component/wxs/memoize.wxs");
function np_8(){var nv_module={nv_exports:{}};function nv_isPrimitive(nv_value){var nv_type = typeof nv_value;return((nv_type === 'boolean' || nv_type === 'number' || nv_type === 'string' || nv_type === 'undefined' || nv_value === null))};function nv_call(nv_fn,nv_args){if (nv_args.nv_length === 2){return(nv_fn(nv_args[(0)],nv_args[(1)]))};if (nv_args.nv_length === 1){return(nv_fn(nv_args[(0)]))};return(nv_fn())};function nv_serializer(nv_args){if (nv_args.nv_length === 1 && nv_isPrimitive(nv_args[(0)])){return(nv_args[(0)])};var nv_obj = ({});for(var nv_i = 0;nv_i < nv_args.nv_length;nv_i++){nv_obj[((nt_5=('key' + nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] = nv_args[((nt_6=(nv_i),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))]};return(nv_JSON.nv_stringify(nv_obj))};function nv_memoize(nv_fn){arguments.nv_length=arguments.length;var nv_cache = ({});return((function (){arguments.nv_length=arguments.length;var nv_key = nv_serializer(arguments);if (nv_cache[((nt_7=(nv_key),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))] === undefined){nv_cache[((nt_8=(nv_key),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = nv_call(nv_fn,arguments)};return(nv_cache[((nt_9=(nv_key),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))])}))};nv_module.nv_exports = nv_memoize;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/object.wxs'] = nv_require("p_./pages/show/list/component/wxs/object.wxs");
function np_9(){var nv_module={nv_exports:{}};var nv_REGEXP = nv_getRegExp('{|}|\x22','g');function nv_keys(nv_obj){return(nv_JSON.nv_stringify(nv_obj).nv_replace(nv_REGEXP,'').nv_split(',').nv_map((function (nv_item){return(nv_item.nv_split(':')[(0)])})))};nv_module.nv_exports.nv_keys = nv_keys;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/style.wxs'] = nv_require("p_./pages/show/list/component/wxs/style.wxs");
function np_10(){var nv_module={nv_exports:{}};var nv_object = nv_require('p_./pages/show/list/component/wxs/object.wxs')();var nv_array = nv_require('p_./pages/show/list/component/wxs/array.wxs')();function nv_kebabCase(nv_word){var nv_newWord = nv_word.nv_replace(nv_getRegExp("[A-Z]",'g'),(function (nv_i){return('-' + nv_i)})).nv_toLowerCase();return(nv_newWord)};function nv_style(nv_styles){if (nv_array.nv_isArray(nv_styles)){return(nv_styles.nv_filter((function (nv_item){return(nv_item != null && nv_item !== '')})).nv_map((function (nv_item){return(nv_style(nv_item))})).nv_join(';'))};if ('Object' === nv_styles.nv_constructor){return(nv_object.nv_keys(nv_styles).nv_filter((function (nv_key){return(nv_styles[((nt_0=(nv_key),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] != null && nv_styles[((nt_1=(nv_key),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))] !== '')})).nv_map((function (nv_key){return([nv_kebabCase(nv_key),[nv_styles[((nt_2=(nv_key),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))]]].nv_join(':'))})).nv_join(';'))};return(nv_styles)};nv_module.nv_exports = nv_style;return nv_module.nv_exports;}

f_['./pages/show/list/component/wxs/utils.wxs'] = nv_require("p_./pages/show/list/component/wxs/utils.wxs");
function np_11(){var nv_module={nv_exports:{}};var nv_bem = nv_require('p_./pages/show/list/component/wxs/bem.wxs')();var nv_memoize = nv_require('p_./pages/show/list/component/wxs/memoize.wxs')();var nv_addUnit = nv_require('p_./pages/show/list/component/wxs/add-unit.wxs')();nv_module.nv_exports = ({nv_bem:nv_memoize(nv_bem),nv_memoize:nv_memoize,nv_addUnit:nv_addUnit,});return nv_module.nv_exports;}

f_['./pages/show/list/index.wxml']={};
f_['./pages/show/list/index.wxml']['city_tools'] =nv_require("m_./pages/show/list/index.wxml:city_tools");
function np_12(){var nv_module={nv_exports:{}};var nv_overseasCityIdList = [118,402];nv_module.nv_exports = ({nv_getCityNm:(function (nv_city){if (!nv_city){return('')} else if (nv_overseasCityIdList.nv_indexOf(nv_city.nv_id) === -1){return(nv_city.nv_nm)} else {return('中国' + nv_city.nv_nm)}}),});return nv_module.nv_exports;}

f_['./pages/show/list/index.wxs'] = nv_require("p_./pages/show/list/index.wxs");
function np_13(){var nv_module={nv_exports:{}};function nv_discountToString(nv_maxDiscSetValue,nv_maxDiscSingleValue,nv_titleInfo,nv_activeTab){if (nv_maxDiscSetValue){return('套票' + nv_maxDiscSetValue + '折起')};if (nv_maxDiscSingleValue){return(nv_maxDiscSingleValue + '折起')};return(nv_activeTab == 1 ? nv_titleInfo.nv_defaultDiscountTip:nv_titleInfo.nv_defaultEarlyTip)};function nv_renderOpt(nv_type){return(nv_type === 1 || nv_type === 11 ? "去预约":"去抢票")};nv_module.nv_exports = ({nv_discountToString:nv_discountToString,nv_renderOpt:nv_renderOpt,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx15();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/calendar/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e%4==0&&e%100!=0||e%400==0}function t(){return(new Date).getFullYear()}function n(){return(new Date).getMonth()+1}function r(){return(new Date).getDate()}function o(e){return Number.isNaN?Number.isNaN(e):e!=e}function a(e,t){e instanceof Date||(e=new Date(e)),t instanceof Date||(t=new Date(t));var n=e.getFullYear(),r=t.getFullYear(),o=e.getMonth(),a=t.getMonth();return n===r?o===a?0:o>a?1:-1:n>r?1:-1}function u(e,t){return(e=new Date(e)).setDate(e.getDate()+t),e}function s(e){return new Date(e)}Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLeapYear=e,exports.getMonthsDays=function(t,n){var r=[31,null,31,30,31,30,31,31,30,31,30,31];return r[1]=e(t)?29:28,r[n-1]},exports.getCurrentYear=t,exports.getCurrentMonth=n,exports.getCurrentDay=r,exports.getToday=function(){var e=new Date;return e.setHours(0,0,0,0),e},exports.getFirstDaysWeek=function(){return(new Date).getMonth()+1},exports.dateFormat=function(e,t){var n=t||new Date,r={"M+":n.getMonth()+1,"d+":n.getDate(),"h+":n.getHours(),"m+":n.getMinutes(),"s+":n.getSeconds(),"q+":Math.floor((n.getMonth()+3)/3)};for(var o in/(y+)/.test(e)&&(e=e.replace(RegExp.$1,(n.getFullYear()+"").substr(4-RegExp.$1.length))),r)RegExp("("+o+")").test(e)&&(e=e.replace(RegExp.$1,1===RegExp.$1.length?r[o]:("00"+r[o]).substr((""+r[o]).length)));return e},exports.isToday=function(e,o,a){return e===t()&&o===n()&&a===r()},exports.isDate=function(e){return"[object Date]"===Object.prototype.toString.call(e)&&!o(e.getTime())},exports.isNaN=o,exports.compareMonth=a,exports.compareDay=function(e,t){e instanceof Date||(e=new Date(e)),t instanceof Date||(t=new Date(t));var n=a(e,t);if(0===n){var r=e.getDate(),o=t.getDate();return r===o?0:r>o?1:-1}return n},exports.getDayByOffset=u,exports.getPrevDay=function(e){return u(e,-1)},exports.getNextDay=function(e){return u(e,1)},exports.copyDate=s,exports.copyDates=function(e){return Array.isArray(e)?e.map((function(e){return null===e?e:s(e)})):s(e)},exports.calcDateNum=function(e){var t=e[0].getTime();return(e[1].getTime()-t)/864e5+1},exports.getTime=function(e){return e instanceof Date?e.getTime():e}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/calendar/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/common/color.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.GRAY_DARK=exports.GRAY=exports.ORANGE=exports.GREEN=exports.WHITE=exports.BLUE=exports.RED=void 0,exports.RED="#ee0a24",exports.BLUE="#1989fa",exports.WHITE="#fff",exports.GREEN="#07c160",exports.ORANGE="#ff976a",exports.GRAY="#323233",exports.GRAY_DARK="#969799"}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/common/color.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/common/component.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.VantComponent=void 0;var e=require("../mixins/basic");exports.VantComponent=function(s){var a={};(function(e,s,a){Object.keys(a).forEach((function(t){e[t]&&(s[a[t]]=e[t])}))})(s,a,{data:"data",props:"properties",mixins:"behaviors",methods:"methods",beforeCreate:"created",created:"attached",mounted:"ready",destroyed:"detached",classes:"externalClasses"}),a.externalClasses=a.externalClasses||[],a.externalClasses.push("custom-class"),a.behaviors=a.behaviors||[],a.behaviors.push(e.basic);var t=s.relation;t&&(a.relations=t.relations,a.behaviors.push(t.mixin)),s.field&&a.behaviors.push("wx://form-field"),a.options={multipleSlots:!0,addGlobalClass:!0},Component(a)}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/common/component.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/common/relation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.useChildren=exports.useParent=void 0,exports.useParent=function(e,n){var t,i="../"+e+"/index";return{relations:(t={},t[i]={type:"ancestor",linked:function(){n&&n.call(this)},linkChanged:function(){n&&n.call(this)},unlinked:function(){n&&n.call(this)}},t),mixin:Behavior({created:function(){var e=this;Object.defineProperty(this,"parent",{get:function(){return e.getRelationNodes(i)[0]}}),Object.defineProperty(this,"index",{get:function(){var n,t;return null===(t=null===(n=e.parent)||void 0===n?void 0:n.children)||void 0===t?void 0:t.indexOf(e)}})}})}},exports.useChildren=function(e,n){var t,i="../"+e+"/index";return{relations:(t={},t[i]={type:"descendant",linked:function(e){n&&n.call(this,e)},linkChanged:function(e){n&&n.call(this,e)},unlinked:function(e){n&&n.call(this,e)}},t),mixin:Behavior({created:function(){var e=this;Object.defineProperty(this,"children",{get:function(){return e.getRelationNodes(i)||[]}})}})}}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/common/relation.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/common/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(){return null==t&&(t=wx.getSystemInfoSync()),t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCurrentPage=exports.toPromise=exports.groupSetData=exports.getAllRect=exports.getRect=exports.pickExclude=exports.requestAnimationFrame=exports.addUnit=exports.getSystemInfoSync=exports.nextTick=exports.range=exports.isDef=void 0;var t,r=require("./validator"),n=require("./version"),o=require("./validator");Object.defineProperty(exports,"isDef",{enumerable:!0,get:function(){return o.isDef}}),exports.range=function(e,t,r){return Math.min(Math.max(e,t),r)},exports.nextTick=function(e){(0,n.canIUseNextTick)()?wx.nextTick(e):setTimeout((function(){e()}),1e3/30)},exports.getSystemInfoSync=e,exports.addUnit=function(e){if((0,r.isDef)(e))return e=String(e),(0,r.isNumber)(e)?e+"px":e},exports.requestAnimationFrame=function(t){return"devtools"===e().platform?setTimeout((function(){t()}),1e3/30):wx.createSelectorQuery().selectViewport().boundingClientRect().exec((function(){t()}))},exports.pickExclude=function(e,t){return(0,r.isPlainObject)(e)?Object.keys(e).reduce((function(r,n){return t.includes(n)||(r[n]=e[n]),r}),{}):{}},exports.getRect=function(e,t){return new Promise((function(r){wx.createSelectorQuery().in(e).select(t).boundingClientRect().exec((function(e){return void 0===e&&(e=[]),r(e[0])}))}))},exports.getAllRect=function(e,t){return new Promise((function(r){wx.createSelectorQuery().in(e).selectAll(t).boundingClientRect().exec((function(e){return void 0===e&&(e=[]),r(e[0])}))}))},exports.groupSetData=function(e,t){(0,n.canIUseGroupSetData)()?e.groupSetData(t):t()},exports.toPromise=function(e){return(0,r.isPromise)(e)?e:Promise.resolve(e)},exports.getCurrentPage=function(){var e=getCurrentPages();return e[e.length-1]}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/common/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/common/validator.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return"function"==typeof t}function e(t){return null!==t&&"object"===(void 0===t?"undefined":o(t))&&!Array.isArray(t)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};Object.defineProperty(exports,"__esModule",{value:!0}),exports.isVideoUrl=exports.isImageUrl=exports.isBoolean=exports.isNumber=exports.isObj=exports.isDef=exports.isPromise=exports.isPlainObject=exports.isFunction=void 0,exports.isFunction=t,exports.isPlainObject=e,exports.isPromise=function(o){return e(o)&&t(o.then)&&t(o.catch)},exports.isDef=function(t){return null!=t},exports.isObj=function(t){var e=void 0===t?"undefined":o(t);return null!==t&&("object"===e||"function"===e)},exports.isNumber=function(t){return/^\d+(\.\d+)?$/.test(t)},exports.isBoolean=function(t){return"boolean"==typeof t};var r=/\.(jpeg|jpg|gif|png|svg|webp|jfif|bmp|dpg)/i,n=/\.(mp4|mpg|mpeg|dat|asf|avi|rm|rmvb|mov|wmv|flv|mkv)/i;exports.isImageUrl=function(t){return r.test(t)},exports.isVideoUrl=function(t){return n.test(t)}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/common/validator.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/common/version.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(e,t){e=e.split("."),t=t.split(".");for(var n=Math.max(e.length,t.length);e.length<n;)e.push("0");for(;t.length<n;)t.push("0");for(var r=0;r<n;r++){var s=parseInt(e[r],10),o=parseInt(t[r],10);if(s>o)return 1;if(s<o)return-1}return 0}((0,t.getSystemInfoSync)().SDKVersion,e)>=0}Object.defineProperty(exports,"__esModule",{value:!0}),exports.canIUseGetUserProfile=exports.canIUseCanvas2d=exports.canIUseNextTick=exports.canIUseGroupSetData=exports.canIUseAnimate=exports.canIUseFormFieldButton=exports.canIUseModel=void 0;var t=require("./utils");exports.canIUseModel=function(){return e("2.9.3")},exports.canIUseFormFieldButton=function(){return e("2.10.3")},exports.canIUseAnimate=function(){return e("2.9.0")},exports.canIUseGroupSetData=function(){return e("2.4.0")},exports.canIUseNextTick=function(){return wx.canIUse("nextTick")},exports.canIUseCanvas2d=function(){return e("2.9.0")},exports.canIUseGetUserProfile=function(){return!!wx.getUserProfile}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/common/version.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/mixins/basic.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.basic=void 0,exports.basic=Behavior({methods:{$emit:function(e,t,i){this.triggerEvent(e,t,i)},set:function(e){return this.setData(e),new Promise((function(e){return wx.nextTick(e)}))}}})}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/mixins/basic.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/mixins/page-scroll.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){var n=(0,r.getCurrentPage)().vanPageScroller;(void 0===n?[]:n).forEach((function(r){"function"==typeof r&&r(e)}))}Object.defineProperty(exports,"__esModule",{value:!0}),exports.pageScrollMixin=void 0;var r=require("../common/utils");exports.pageScrollMixin=function(n){return Behavior({attached:function(){var o=(0,r.getCurrentPage)();(0,r.isDef)(o)&&(Array.isArray(o.vanPageScroller)?o.vanPageScroller.push(n.bind(this)):o.vanPageScroller="function"==typeof o.onPageScroll?[o.onPageScroll.bind(o),n.bind(this)]:[n.bind(this)],o.onPageScroll=e)},detached:function(){var e,o=(0,r.getCurrentPage)();(0,r.isDef)(o)&&(o.vanPageScroller=(null===(e=o.vanPageScroller)||void 0===e?void 0:e.filter((function(e){return e!==n})))||[])}})}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/mixins/page-scroll.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/component/mixins/touch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.touch=void 0;var t=10;exports.touch=Behavior({methods:{resetTouchStatus:function(){this.direction="",this.deltaX=0,this.deltaY=0,this.offsetX=0,this.offsetY=0},touchStart:function(t){this.resetTouchStatus();var s=t.touches[0];this.startX=s.clientX,this.startY=s.clientY},touchMove:function(s){var e=s.touches[0];this.deltaX=e.clientX-this.startX,this.deltaY=e.clientY-this.startY,this.offsetX=Math.abs(this.deltaX),this.offsetY=Math.abs(this.deltaY),this.direction=this.direction||function(s,e){return s>e&&s>t?"horizontal":e>s&&e>t?"vertical":""}(this.offsetX,this.offsetY)}}})}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/component/mixins/touch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/enums.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.topEnums={1:"https://obj.pipi.cn/festatic/common/image/ec8055b84156bef781be1a63730d73d5.png",2:"https://obj.pipi.cn/festatic/common/image/5ff8b141cdc5487760d847dd4e0535fa.png",3:"https://obj.pipi.cn/festatic/common/image/d49a0e74ec7496c893f559ebd0185e82.png",4:"https://obj.pipi.cn/festatic/common/image/83415e98590b0f2a23bc01c3bc1477d8.png",5:"https://obj.pipi.cn/festatic/common/image/ef7025b8d4bbf810b310cd32ebcc6a16.png",6:"https://obj.pipi.cn/festatic/common/image/0dbf430a620b1e582e668c7b275c1087.png",7:"https://obj.pipi.cn/festatic/common/image/6a40905b23cd502cfa9ea0ab5a3f9ec0.png",8:"https://obj.pipi.cn/festatic/common/image/174c21748bfb55abe99b775e36262dd6.png",9:"https://obj.pipi.cn/festatic/common/image/5629cbd4b15cb82f70282089bb397886.png",10:"https://obj.pipi.cn/festatic/common/image/f2f2cfe75f568fb47da73db32149493e.png",11:"https://obj.pipi.cn/festatic/common/image/4c0968f2c5f6c3179f530ef449d52a37.png",12:"https://obj.pipi.cn/festatic/common/image/a8eca82b0f5a88b57b2933522270d8f9.png",13:"https://obj.pipi.cn/festatic/common/image/0928efd12bfb79539d13dec147287453.png",14:"https://obj.pipi.cn/festatic/common/image/6c1c545248a5af2d85b3276c663ba4be.png",15:"https://obj.pipi.cn/festatic/common/image/43ad47d461047b89222df398ac0ffcbb.png"},exports.idMapName={1:"swiper",2:"banner",3:"offers",4:"goodReads",5:"brandPavilion",6:"artistBigShot",7:"mustSeeShows"},exports.slotMap={swiper:"",banner:"",offers:"",goodReads:"",brandPavilion:"",artistBigShot:"",mustSeeShows:""}}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/enums.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/show/list/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t};exports.getColor=function(n,e,o){var u="-color-"+e+"-",i=r.store.get(u);return i&&"object"===(void 0===i?"undefined":t(i))?i:new Promise((function(t,o){var i=n.getContext("2d"),a=n.createImage();a.src=e,a.onload=function(n){var e=.1*a.width,o=.1*a.height;i.drawImage(a,0,0,e,o);var f=function(t){for(var r=Array.from(t),n={},e=0;e<r.length;){var o=r[e],u=r[e+1],i=r[e+2];e+=4;var a=[o,u,i].join(",");a in n?++n[a]:n[a]=1}var f=[];for(var c in n)f.push({rgb:"rgb("+c+")",num:n[c],rgbComponents:c.split(",").map(Number)});return f.filter((function(t){return t.rgbComponents.every((function(t){return t>15&&t<240}))})).sort((function(t,r){return r.num-t.num}))[0]}(i.getImageData(e/10*9,0,e/10,o).data);r.store.set(u,f,{expires:604800}),t(f)}}))},exports.getStringByteLength=function(t){if(t&&"string"==typeof t){var r=t.match(/[^\x00-\xff]/g)||[];return t.length+r.length}return 0};exports.RGBToHSB=function(t,r,n){t/=255,r/=255,n/=255;var e=Math.max(t,r,n),o=e-Math.min(t,r,n),u=0===o?0:o&&e===t?(r-n)/o:e===r?2+(n-t)/o:4+(t-r)/o;return[60*(u<0?u+6:u),e&&o/e*100,100*e]},exports.HSBToRGB=function(t,r,n){r/=100,n/=100;var e=function(r){return(r+t/60)%6},o=function(t){return n*(1-r*Math.max(0,Math.min(e(t),4-e(t),1)))};return[255*o(5),255*o(3),255*o(1)]};var r=getApp()}();
},{isPage:false,isComponent:false,currentFile:'pages/show/list/util.js'});$gwx15_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_0 || [];
function gz$gwx15_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'||'],[[7],[3,'countTimeH']],[[7],[3,'countTimeM']]],[[7],[3,'countTimeS']]],[[7],[3,'saleTime']]])
Z([[2,'||'],[[2,'||'],[[7],[3,'countTimeH']],[[7],[3,'countTimeM']]],[[7],[3,'countTimeS']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_0=true;
var x=['./pages/show/list/component/art-count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/art-count-down/index.wxml'] = [$gwx15_XC_0, './pages/show/list/component/art-count-down/index.wxml'];else __wxAppCode__['pages/show/list/component/art-count-down/index.wxml'] = $gwx15_XC_0( './pages/show/list/component/art-count-down/index.wxml' );
	;__wxRoute = "pages/show/list/component/art-count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/art-count-down/index.js";define("pages/show/list/component/art-count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../../scripts/utils");getApp().MovieComponent({properties:{endTime:{type:Number,required:!0},currentTime:{type:Number},artProjectIndex:{type:String}},data:{interval:null,countTime:0,countTimeH:"",countTimeM:"",countTimeS:"",saleTime:""},attached:function(){var e;if(e=this.data.currentTime?this.data.currentTime:(new Date).getTime(),this.setData({countTime:this.data.endTime-e}),this.data.endTime>e)if(this.data.countTime<864e5)this.startCountTime();else{var a=(0,t.formatDate)(this.data.endTime,"M月d日 hh:mm ");this.setData({saleTime:a})}else this.triggerEvent("onCountDownFinish",this.data.artProjectIndex)},detached:function(){this.data.interval&&(clearInterval(this.data.interval),this.data.interval=null)},methods:{startCountTime:function(){var t=this;this.initCountDownStr(this.data.countTime),clearInterval(this.data.interval);var e=setInterval((function(){t.setData({countTime:t.data.countTime-1e3}),t.initCountDownStr(t.data.countTime),t.data.countTime<=0&&(clearInterval(t.data.interval),t.triggerEvent("onCountDownFinish",t.data.artProjectIndex))}),1e3);this.setData({interval:e})},initCountDownStr:function(t){var e,a,i;e=Math.floor(t/36e5),a=Math.floor((t-60*e*60*1e3)/6e4),i=Math.floor((t-60*e*60*1e3-60*a*1e3)/1e3),this.setData({countTimeH:e<10?"0"+e:e,countTimeM:a<10?"0"+a:a,countTimeS:i<10?"0"+i:i})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/art-count-down/index.js'});require("pages/show/list/component/art-count-down/index.js");$gwx15_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_1 || [];
function gz$gwx15_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]])
Z([3,'onScrollReport'])
Z([3,'art-project-item'])
Z([3,'true'])
Z([3,'idx'])
Z([3,'tourGroupProject'])
Z([[6],[[6],[[7],[3,'item']],[3,'tourInfoVo']],[3,'tourGroupProjectVoList']])
Z([3,'gotoProjectDetail'])
Z([a,[3,'art-project-content scroll-view-stats '],[[2,'?:'],[[6],[[7],[3,'tourGroupProject']],[3,'hasCountDown']],[1,'hasCountDown'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[6],[[6],[[7],[3,'item']],[3,'tourInfoVo']],[3,'tourGroupProjectVoList']],[3,'length']],[1,1]],[1,'width100'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'tourGroupProject']],[3,'styleClass']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'clickLeftOrRight']],[1,'left']],[1,'slide-left'],[1,'']]])
Z([[6],[[7],[3,'tourGroupProject']],[3,'jumpDetailUrl']])
Z([[6],[[7],[3,'tourGroupProject']],[3,'performanceId']])
Z([[6],[[6],[[7],[3,'tourGroupProject']],[3,'dataSeed']],[3,'viewBid']])
Z([[6],[[6],[[7],[3,'tourGroupProject']],[3,'dataSeed']],[3,'val_lab']])
Z([3,'art-info'])
Z([[6],[[7],[3,'tourGroupProject']],[3,'hasCountDown']])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[1,'--']],[[7],[3,'idx']]])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'tourGroupProject']],[3,'onSaleTime']])
Z([[6],[[7],[3,'tourGroupProject']],[3,'saleText']])
Z([[2,'==='],[[6],[[7],[3,'tourGroupProject']],[3,'btnText']],[1,'去抢票']])
Z([[2,'!'],[[6],[[7],[3,'tourGroupProject']],[3,'styleClass']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_1=true;
var x=['./pages/show/list/component/artistList-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_1_1()
var fE=_v()
_(r,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,1,oH,hG,gg)){lK.wxVkey=1
var aL=_mz(z,'scroll-view',['enableFlex',-1,'scrollX',-1,'bindscroll',2,'class',1,'scrollWithAnimation',2],[],oH,hG,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'view',['bind:tap',8,'class',1,'data-jumpdetailurl',2,'data-performanceId',3,'data-view_bid',4,'data-view_lab',5],[],oP,bO,gg)
var hU=_n('view')
_rz(z,hU,'class',14,oP,bO,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,15,oP,bO,gg)){oV.wxVkey=1
var lY=_mz(z,'art-count-down',['artProjectIndex',16,'bind:onCountDownFinish',1,'endTime',2],[],oP,bO,gg)
_(oV,lY)
}
var cW=_v()
_(hU,cW)
if(_oz(z,19,oP,bO,gg)){cW.wxVkey=1
}
var oX=_v()
_(hU,oX)
if(_oz(z,20,oP,bO,gg)){oX.wxVkey=1
}
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
oX.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,21,oP,bO,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(xQ,fS)
return xQ
}
tM.wxXCkey=4
_2z(z,7,eN,oH,hG,gg,tM,'tourGroupProject','idx','')
_(lK,aL)
}
lK.wxXCkey=1
lK.wxXCkey=3
return cI
}
fE.wxXCkey=4
_2z(z,0,cF,e,s,gg,fE,'item','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/artistList-v2/index.wxml'] = [$gwx15_XC_1, './pages/show/list/component/artistList-v2/index.wxml'];else __wxAppCode__['pages/show/list/component/artistList-v2/index.wxml'] = $gwx15_XC_1( './pages/show/list/component/artistList-v2/index.wxml' );
	;__wxRoute = "pages/show/list/component/artistList-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/artistList-v2/index.js";define("pages/show/list/component/artistList-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=require("../../../../../scripts/show/activity"),r=(e=t)&&e.__esModule?e:{default:e},i=require("../../../../../scripts/show/utils"),o=getApp();o.MovieComponent({options:{multipleSlots:!0},properties:{list:{type:Array,default:[]},categoryId:{type:String,default:""},categoryName:{type:String,default:""}},observers:{},data:{activeIndex:0,clickLeftOrRight:"right",artList:[]},attached:function(){var e=this;setTimeout((function(){e.onScrollReport()}),0)},methods:{handleChooseArt:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(o,a){try{var c=t[o](a),n=c.value}catch(e){return void r(e)}if(!c.done)return Promise.resolve(n).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(n)}("next")}))}}(regeneratorRuntime.mark((function r(){var i,o,a,c,n;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(i=e.currentTarget.dataset.index,o=t.data,a=o.categoryName,c=o.categoryId,n=o.list,i!==t.data.activeIndex){r.next=7;break}return t.setTag("movie",{c_6yPP8:{bid:"b_movie_eundh7k9_mc",category:a,category_id:c,celebrity_id:n[i].celebrityId,index:i}}),t.stats("b_movie_eundh7k9_mc",{category_id:c,index:i,celebrity_id:n[i].celebrityId}),t.gotoArtDetail(),r.abrupt("return");case 7:t.setData({activeIndex:i,clickLeftOrRight:i>=t.data.activeIndex?"right":"left"},(function(){t.scrollIntoView()})),t.setTag("movie",{c_6yPP8:{bid:"b_movie_eundh7k9_mc",category:a,category_id:c,celebrity_id:n[i].celebrityId,index:i}}),t.stats("b_movie_eundh7k9_mc",{category_id:c,index:i,celebrity_id:n[i].celebrityId}),t.reportProjectMv(i);case 11:case"end":return r.stop()}}),r,t)})))()},reportProjectMv:function(e){for(var t=this.data,r=t.categoryName,i=t.categoryId,o=t.list[e].tourInfoVo.tourGroupProjectVoList,a=0;a<2;a++)o[a]&&this.stats("view","b_movie_34r244u4_mv",{performance_id:o[a].performanceId,category_id:i,category:r})},gotoProjectDetail:function(e){var t=e.currentTarget.dataset,r=t.performanceid,a=t.jumpdetailurl,c=this.data,n=c.categoryName,d=c.categoryId;r&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_34r244u4_mc",category:n,category_id:d,performance_id:r}}),this.stats("b_movie_34r244u4_mc",{category_id:d,performance_id:r}),o.goto(a?(0,i.transformShowDetailUrl)(a):"/pages/show/detail/index?id="+r))},gotoArtDetail:function(){var e=this.data.list[this.data.activeIndex]||{},t=e.jumpUrl,i=e.celebrityId,o=this.data,a=o.categoryName,c=o.categoryId,n=o.activeIndex;t&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_mpfq12r1_mc",category:a,category_id:c,celebrity_id:i,index:n}}),this.stats("b_movie_mpfq12r1_mc",{category_id:c,celebrity_id:i,index:n}),r.default.jumpPageOrWeb(t))},onCountDownFinish:function(e){this.triggerEvent("onCountDownFinish",e.detail)},scrollIntoView:function(){var e=this;setTimeout((function(){e.artScroller?e.artScroller.scrollIntoView("#artScrollEl-"+e.data.activeIndex):wx.createSelectorQuery().in(e).select("#artScrollview").node().exec((function(t){t&&t.length&&t[0]&&(e.artScroller=t[0].node,e.artScroller.scrollIntoView("#artScrollEl-"+e.data.activeIndex))}))}),220)},onScrollReport:function(){o.page().onScrollView()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/artistList-v2/index.js'});require("pages/show/list/component/artistList-v2/index.js");$gwx15_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_2 || [];
function gz$gwx15_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-page-artist-wrapper'])
Z([3,'onScrollReport'])
Z([3,'artist-list'])
Z([a,[3,'art-'],[[2,'-'],[[7],[3,'activeIndex']],[1,1]]])
Z([[7],[3,'list']])
Z([3,'ipId'])
Z([3,'handleChooseItem'])
Z([a,[3,'icon-item scroll-view-stats '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'list']],[3,'length']],[1,1]]],[1,'last'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'b_movie_eundh7k9_mv'])
Z([[9],[[9],[[8],'category_id',[[7],[3,'categoryId']]],[[8],'celebrity_id',[[6],[[7],[3,'item']],[3,'celebrityId']]]],[[8],'index',[[7],[3,'index']]]])
Z([a,z[3][1],z[8]])
Z([[6],[[7],[3,'item']],[3,'concern']])
Z([[2,'==='],[[7],[3,'activeIndex']],[[7],[3,'index']]])
Z([[6],[[7],[3,'performance']],[3,'performanceId']])
Z([3,'handleGoDetail'])
Z([3,'item-main scroll-view-stats'])
Z([3,'b_movie_34r244u4_mv'])
Z([[9],[[8],'performance_id',[[6],[[7],[3,'performance']],[3,'performanceId']]],[[8],'category_id',[[7],[3,'categoryId']]]])
Z([3,'item-right'])
Z([3,'item-title'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([[7],[3,'showGeneralAgentIcon']])
Z([[6],[[7],[3,'performance']],[3,'shopName']])
Z([3,'item-money'])
Z([[2,'==='],[[6],[[7],[3,'performance']],[3,'priceRangeType']],[1,1]])
Z([[6],[[7],[3,'performance']],[3,'showPriceSuffix']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_2=true;
var x=['./pages/show/list/component/artistList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_2_1()
var t1=_n('view')
_rz(z,t1,'class',0,e,s,gg)
var b3=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'bindscroll',1,'class',1,'scrollIntoView',2],[],e,s,gg)
var o4=_v()
_(b3,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'view',['bind:tap',6,'class',1,'data-index',2,'data-view_bid',3,'data-view_lab',4,'id',5],[],f7,o6,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,12,f7,o6,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,13,f7,o6,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,4,x5,e,s,gg,o4,'item','index','ipId')
_(t1,b3)
var e2=_v()
_(t1,e2)
if(_oz(z,14,e,s,gg)){e2.wxVkey=1
var lCB=_mz(z,'view',['bind:tap',15,'class',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',19,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',20,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,21,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,22,e,s,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(aDB,eFB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,23,e,s,gg)){tEB.wxVkey=1
}
var xIB=_n('view')
_rz(z,xIB,'class',24,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,25,e,s,gg)){oJB.wxVkey=1
}
else{oJB.wxVkey=2
var fKB=_v()
_(oJB,fKB)
if(_oz(z,26,e,s,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
}
oJB.wxXCkey=1
_(aDB,xIB)
tEB.wxXCkey=1
_(lCB,aDB)
_(e2,lCB)
}
else{e2.wxVkey=2
}
e2.wxXCkey=1
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/artistList/index.wxml'] = [$gwx15_XC_2, './pages/show/list/component/artistList/index.wxml'];else __wxAppCode__['pages/show/list/component/artistList/index.wxml'] = $gwx15_XC_2( './pages/show/list/component/artistList/index.wxml' );
	;__wxRoute = "pages/show/list/component/artistList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/artistList/index.js";define("pages/show/list/component/artistList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../../../../../scripts/show/user")),a=e(require("../../../../../scripts/show/activity")),r=require("../../../../../scripts/show/utils"),n=getApp(),i=require("miniprogram-computed"),c=require("../../../../../scripts/utils").cloneDeep,o={1:"cancel",2:"delay",3:"partial-delay",4:"partial-cancel",5:"delay-cancel",6:"delay-cancel"},s={1:"pre",2:"yu",3:"ticketing",4:"soldout",5:"remove",11:"will-pre"};n.MovieComponent({behaviors:[i],options:{multipleSlots:!0},properties:{list:{type:Array,default:[]},artistInfo:{type:Object,default:{}},categoryId:{type:String,default:""},categoryName:{type:String,default:""}},observers:{artistInfo:function(){this.initData()}},data:{activeIndex:0,performance:{},cacheData:{},scrollLeft:0,tagType:""},computed:{showGeneralAgentIcon:function(e){if(!e.performance)return!1;var t=e.performance,a=t.exclusive;return!(!t.generalAgent||a)},showExclusiveAgentIcon:function(e){return e.performance&&!!e.performance.exclusive},showXZGP:function(e){return!e.performance.unusualSaleStatus&&!!e.performance.seatType&&0!==e.performance.seatType&&[2,3].includes(e.performance.performanceLabelVO&&e.performance.performanceLabelVO.saleLabel)},showNormal:function(e){return!e.performance.unusualSaleStatus&&!e.performance.seatType&&[1,2,3,11].includes(e.performance.performanceLabelVO&&e.performance.performanceLabelVO.saleLabel)},isHideSaleTag:function(e){return!(0===e.performance.seatType&&3===e.performance.performanceLabelVO.saleLabel)}},methods:{getTagType:function(){var e,t=this.data.performance,a=t.performanceLabelVO&&t.performanceLabelVO.saleLabel,r=t.unusualSaleStatus;e=r&&o[r]?o[r]:s[a]||"",this.setData({tagType:e})},handleGoDetail:function(){var e=this.data,t=e.categoryName,a=e.categoryId,i=this.data.performance,c=i.performanceId,o=i.jumpDetailUrl;(this.data.list[this.data.activeIndex]||{}).dataSeed,c&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_34r244u4_mc",category:t,category_id:a,performance_id:c}}),this.stats("b_movie_34r244u4_mc",{category_id:a,performance_id:c}),n.goto(o?(0,r.transformShowDetailUrl)(o):"/pages/show/detail/index?id="+c))},initData:function(e){e||this.setData({activeIndex:0});var t=e||this.data.artistInfo,a={};t&&(a=this.initPrice(t)),this.setData({performance:a}),this.getTagType()},initPrice:function(e){return e.priceRange&&"价格待定"!==e.priceRange&&e.priceRange.split("-").length>1&&(e.showPriceSuffix=!0),e.posterUrl=e.posterUrl||"https://obj.pipi.cn/festatic/common/image/f46ef89feb37e9f8ba256e5a8ef9eafe.png",e},handleChooseItem:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(n,i){try{var c=t[n](i),o=c.value}catch(e){return void a(e)}if(!c.done)return Promise.resolve(o).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(o)}("next")}))}}(regeneratorRuntime.mark((function a(){var r,i,o,s,u,l,d,f;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=e.currentTarget.dataset.index,t.setData({activeIndex:r}),i=t.data,o=i.categoryName,s=i.categoryId,u=i.list,l=i.cacheData,t.setTag("movie",{c_6yPP8:{bid:"b_movie_eundh7k9_mc",category:o,category_id:s,celebrity_id:u[r].celebrityId,index:r}}),t.stats("b_movie_eundh7k9_mc",{category_id:s,index:r,celebrity_id:u[r].celebrityId}),d={categoryId:s,celebrityId:u[r].celebrityId,sellChannel:7,token:t.user.token},f=JSON.stringify(d),!l[f]){a.next=11;break}return t.setData({performance:l[f]}),t.getTagType(),a.abrupt("return");case 11:return a.abrupt("return",n.request().get("/maoyansh/myshow/ajax/channelPage/celebrityProject").query(d).header({"content-type":"application/json"}).end().then((function(e){return e.body})).then((function(e){var a=e.data;if(200===e.code){a=a||[],t.initData(a);var r=c(t.data.cacheData);r[f]=t.data.performance,t.setData({cacheData:r})}})).catch((function(e){return[]})));case 12:case"end":return a.stop()}}),a,t)})))()},handleItemClick:function(){var e=this.data.list[this.data.activeIndex]||{},t=e.jumpUrl,r=e.celebrityId,n=this.data,i=n.categoryName,c=n.categoryId,o=n.activeIndex;t&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_mpfq12r1_mc",category:i,category_id:c,celebrity_id:r,index:o}}),this.stats("b_movie_mpfq12r1_mc",{category_id:c,celebrity_id:r,index:o}),a.default.jumpPageOrWeb(t))},onScrollReport:function(){n.page().onScrollView()}},lifetimes:{detached:function(){},attached:function(){this.user=(0,t.default)(n.$user)||{},this.initData()}},pageLifetimes:{show:function(){},hide:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/artistList/index.js'});require("pages/show/list/component/artistList/index.js");$gwx15_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_3 || [];
function gz$gwx15_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
Z([3,'calendar-warp'])
Z([[12],[[6],[[7],[3,'computed']],[3,'getMonths']],[[5],[[5],[[7],[3,'minDate']]],[[7],[3,'maxDate']]]])
Z([3,'index'])
Z([[7],[3,'allowSameDay']])
Z([3,'onClickDay'])
Z([[7],[3,'currentDate']])
Z([3,'custom-day'])
Z([3,'custom-day-bottom-info'])
Z([3,'custom-day-info'])
Z([3,'custom-day-selected'])
Z([3,'custom-month'])
Z([3,'custom-month-days-list'])
Z([3,'custom-month-title'])
Z([[7],[3,'item']])
Z([[7],[3,'firstDayOfWeek']])
Z([[7],[3,'formatter']])
Z([[7],[3,'maxDate']])
Z([[7],[3,'minDate']])
Z([[7],[3,'type']])
Z([3,'onConfirm'])
Z([3,'footer-wrapper'])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_3=true;
var x=['./pages/show/list/component/calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_3_1()
var hMB=_n('slot')
_rz(z,hMB,'name',0,e,s,gg)
_(r,hMB)
var oNB=_n('view')
_rz(z,oNB,'class',1,e,s,gg)
var cOB=_v()
_(oNB,cOB)
var oPB=function(aRB,lQB,tSB,gg){
var bUB=_mz(z,'month',['allowSameDay',4,'bind:clickDay',1,'currentDate',2,'customDay',3,'customDayBottomInfo',4,'customDayInfo',5,'customDaySelected',6,'customMonth',7,'customMonthDaysList',8,'customMonthTitle',9,'date',10,'firstDayOfWeek',11,'formatter',12,'maxDate',13,'minDate',14,'type',15],[],aRB,lQB,gg)
_(tSB,bUB)
return tSB
}
cOB.wxXCkey=4
_2z(z,2,oPB,e,s,gg,cOB,'item','index','index')
var oVB=_mz(z,'view',['catchtap',20,'class',1],[],e,s,gg)
var xWB=_n('slot')
_rz(z,xWB,'name',22,e,s,gg)
_(oVB,xWB)
_(oNB,oVB)
_(r,oNB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/calendar/index.wxml'] = [$gwx15_XC_3, './pages/show/list/component/calendar/index.wxml'];else __wxAppCode__['pages/show/list/component/calendar/index.wxml'] = $gwx15_XC_3( './pages/show/list/component/calendar/index.wxml' );
	;__wxRoute = "pages/show/list/component/calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/calendar/index.js";define("pages/show/list/component/calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var a=[],r=!0,i=!1,n=void 0;try{for(var s,l=t[Symbol.iterator]();!(r=(s=l.next()).done)&&(a.push(s.value),!e||a.length!==e);r=!0);}catch(t){i=!0,n=t}finally{try{!r&&l.return&&l.return()}finally{if(i)throw n}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=require("./utils/index"),r=(0,a.getToday)().getTime(),i=(t=(0,a.getToday)(),new Date(t.getFullYear(),t.getMonth()+6,t.getDate()).getTime()),n=function(t){return t instanceof Date?t.getTime():t};getApp().MovieComponent({options:{multipleSlots:!0},externalClasses:["custom-week","custom-month","custom-day","custom-day-selected","custom-month-title","custom-month-days-list","custom-day-info","custom-day-bottom-info"],properties:{defaultDate:{type:null,observer:function(t){this.setData({currentDate:t})}},formatter:null,allowSameDay:{type:Boolean,value:!0},type:{type:String,value:"single"},minDate:{type:Number,value:r},maxDate:{type:Number,value:i},firstDayOfWeek:{type:Number,value:0}},data:{currentDate:null},observers:{defaultDate:function(t){this.setData({currentDate:this.getInitialDate(t)})}},attached:function(){this.setData({currentDate:this.getInitialDate(this.data.defaultDate)})},methods:{limitDateRange:function(t,e,r){return e=e||this.data.minDate,r=r||this.data.maxDate,-1===(0,a.compareDay)(t,e)?e:1===(0,a.compareDay)(t,r)?r:t},getInitialDate:function(t){var r=this;if(null===t)return t;var i=this.data,n=i.type,s=i.minDate,l=i.maxDate,u=(0,a.getToday)().getTime();if("range"===n){Array.isArray(t)||(t=[]);var o=e(t||[],2),c=o[0],m=o[1];return c&&!m&&(m=c),[this.limitDateRange(c||u,s,(0,a.getPrevDay)(new Date(l)).getTime()),this.limitDateRange(m||u,s)]}return"multiple"===n?Array.isArray(t)?t.map((function(t){return r.limitDateRange(t)})):[this.limitDateRange(u)]:(t&&!Array.isArray(t)||(t=u),this.limitDateRange(t))},onClickDay:function(t){var r=t.detail.date,i=this.data,n=i.type,s=i.currentDate;if("range"===n){if(!s)return void this.select([r,null]);var l=e(s,2),u=l[0],o=l[1];if(u&&!o){var c=(0,a.compareDay)(r,u);1===c?this.select([u,r]):-1===c?this.select([r,null]):this.data.allowSameDay&&this.select([r,r])}else this.select([r,null])}else if("multiple"===n){if(!s)return void this.select([r]);var m=void 0;s.some((function(t,e){var i=0===(0,a.compareDay)(t,r);return i&&(m=e),i}))?(s.splice(m,1),this.triggerEvent("unselect",(0,a.copyDates)(unselectedDate))):this.select([].concat(function(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}(s),[r]))}else this.select(r)},select:function(t){this.setData({currentDate:Array.isArray(t)?t.map(n):n(t)}),this.triggerEvent("select",(0,a.copyDates)(this.data.currentDate))},onConfirm:function(){var t=this;wx.nextTick((function(){t.triggerEvent("confirm",null===t.data.currentDate?t.data.currentDate:(0,a.copyDates)(t.data.currentDate))}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/calendar/index.js'});require("pages/show/list/component/calendar/index.js");$gwx15_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_4 || [];
function gz$gwx15_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'days']])
Z([3,'index'])
Z([3,'clickDay'])
Z([a,[3,'month-day custom-day flexCC '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'className']],[[6],[[7],[3,'item']],[3,'className']],[1,'']],[3,' '],[[6],[[7],[3,'item']],[3,'customClass']],[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isSelected']],[1,'custom-day-selected'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'topInfo']])
Z([[6],[[7],[3,'item']],[3,'bottomInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_4=true;
var x=['./pages/show/list/component/calendar/month/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_4_1()
var fYB=_v()
_(r,fYB)
var cZB=function(o2B,h1B,c3B,gg){
var l5B=_mz(z,'view',['bindtap',2,'class',1,'data-index',2],[],o2B,h1B,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,5,o2B,h1B,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,6,o2B,h1B,gg)){t7B.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
_(c3B,l5B)
return c3B
}
fYB.wxXCkey=2
_2z(z,0,cZB,e,s,gg,fYB,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/calendar/month/index.wxml'] = [$gwx15_XC_4, './pages/show/list/component/calendar/month/index.wxml'];else __wxAppCode__['pages/show/list/component/calendar/month/index.wxml'] = $gwx15_XC_4( './pages/show/list/component/calendar/month/index.wxml' );
	;__wxRoute = "pages/show/list/component/calendar/month/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/calendar/month/index.js";define("pages/show/list/component/calendar/month/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var a=[],r=!0,n=!1,s=void 0;try{for(var o,i=t[Symbol.iterator]();!(r=(o=i.next()).done)&&(a.push(o.value),!e||a.length!==e);r=!0);}catch(t){n=!0,s=t}finally{try{!r&&i.return&&i.return()}finally{if(n)throw s}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},e=require("../utils/index");getApp().MovieComponent({externalClasses:["custom-month","custom-day","custom-month-title","custom-month-days-list","custom-day-info","custom-day-bottom-info","custom-day-selected"],properties:{date:{type:null},months:{type:null,value:0},type:{type:String,observer:"setDays"},minDate:{type:null,observer:"setDays"},maxDate:{type:null,observer:"setDays"},formatter:{type:null,observer:"setDays"},allowSameDay:{type:Boolean},currentDate:{type:null,observer:"setDays"},firstDayOfWeek:{type:Number,observer:"setDays"}},data:{days:[]},methods:{setDays:function(){for(var t=new Date(this.data.date),a=[],r=t.getFullYear(),n=t.getMonth(),s=(0,e.getMonthsDays)(r,n+1),o=void 0,i=void 0,y=void 0,u=void 0,l=1;l<=s;l++)o=new Date(r,n,l),i=this.getDayType(o),u={date:o,text:(y=(0,e.isToday)(r,n+1,l))?"今天":l,className:y?i?"today "+i:"today":i,isSelected:"selected"===i,type:i,bottomInfo:"",topInfo:"",customClass:""},this.data.formatter&&(u=this.data.formatter(u)),a.push(u);this.setData({days:a})},getDayType:function(t){var a=this.data,r=a.type,n=a.minDate,s=a.maxDate,o=a.currentDate;return(0,e.compareDay)(t,n)<0||(0,e.compareDay)(t,s)>0?"disabled":"single"===r?0===(0,e.compareDay)(t,o)?"selected":"":"multiple"===r?this.getMultipleDayType(t):"range"===r?this.getRangeDayType(t):""},getMultipleDayType:function(t){var a=this.data.currentDate;return Array.isArray(a)&&function(t){return a.some((function(a){return 0===(0,e.compareDay)(a,t)}))}(t)?"selected":""},getRangeDayType:function(a){var r=this.data.currentDate;if(!Array.isArray(r))return"";var n=t(r,2),s=n[0],o=n[1];if(!s)return"";var i=(0,e.compareDay)(a,s);if(!o)return 0===i?"start":"";var y=(0,e.compareDay)(a,o);return 0===i&&0===y&&this.data.allowSameDay?"start-end":0===i?"start":0===y?"end":i>0&&y<0?"middle":""},clickDay:function(t){var e=t.currentTarget.dataset.index,a=this.data.days[e];"disabled"!==a.type&&this.triggerEvent("clickDay",a)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/calendar/month/index.js'});require("pages/show/list/component/calendar/month/index.js");$gwx15_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_5 || [];
function gz$gwx15_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'robPerfs']])
Z([3,'performanceId'])
Z([3,'handleClick'])
Z([a,[3,'top-project-grid-one '],[[2,'?:'],[[2,'==='],[[7],[3,'grid']],[1,2]],[1,'grid-two'],[1,'']]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'performanceId']])
Z([[7],[3,'index']])
Z([a,[3,'{ custom: { performance_id: \x27'],z[5],[3,'\x27} }']])
Z([3,'b_movie_drwh199q_mv'])
Z([a,[3,'background: '],[[6],[[7],[3,'item']],[3,'mainColor']]])
Z([[6],[[7],[3,'item']],[3,'barrages']])
Z([3,'active-card-tab-bottom-tag-wrap'])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'item']],[3,'preSale']]])
Z([3,'countDownEnd'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'countTime']]]])
Z(z[5])
Z([3,'即将开抢'])
Z([[6],[[7],[3,'item']],[3,'countTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_5=true;
var x=['./pages/show/list/component/cardProject/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_5_1()
var b9B=_v()
_(r,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'view',['catchtap',2,'class',1,'data-detail',2,'data-id',3,'data-item_index',4,'data-val_lab',5,'data-view_bid',6,'style',7],[],oBC,xAC,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,10,oBC,xAC,gg)){oFC.wxVkey=1
}
var cGC=_n('view')
_rz(z,cGC,'class',11,oBC,xAC,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,12,oBC,xAC,gg)){oHC.wxVkey=1
var lIC=_mz(z,'count-down-time',['bind:countDownEnd',13,'isHasCountTime',1,'performanceId',2,'prefixTxt',3,'time',4],[],oBC,xAC,gg)
_(oHC,lIC)
}
else{oHC.wxVkey=2
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(hEC,cGC)
oFC.wxXCkey=1
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=4
_2z(z,0,o0B,e,s,gg,b9B,'item','index','performanceId')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/cardProject/index.wxml'] = [$gwx15_XC_5, './pages/show/list/component/cardProject/index.wxml'];else __wxAppCode__['pages/show/list/component/cardProject/index.wxml'] = $gwx15_XC_5( './pages/show/list/component/cardProject/index.wxml' );
	;__wxRoute = "pages/show/list/component/cardProject/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/cardProject/index.js";define("pages/show/list/component/cardProject/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}var t,r=require("../../../../../scripts/show/activity"),a=(t=r)&&t.__esModule?t:{default:t},i=require("../../../../../scripts/show/utils"),n=getApp(),o=require("miniprogram-computed");n.MovieComponent({behaviors:[o],options:{styleIsolation:"shared",multipleSlots:!0},properties:{categoryId:{type:String,default:""},categoryName:{type:String,default:""},robPerfs:{type:Array,default:function(){return[]}},grid:Number},data:{},computed:{},watch:{},methods:{handleClick:function(e){var t=this.data,r=t.categoryName,n=t.categoryId,o=e.currentTarget.dataset||{},d=o.id,c=o.detail,s=o.item_index;if(d){this.setTag("movie",{c_6yPP8:{bid:"b_movie_drwh199q_mc",category:r,category_id:n,index:s,performance_id:d}}),this.stats("b_movie_drwh199q_mc",{category_id:n,index:s,performance_id:d});var u="/pages/show/detail/index?id="+d;c.jumpDetailUrl&&(u=(0,i.transformShowDetailUrl)(c.jumpDetailUrl)),a.default.jumpPageOrWeb(u);var f=(this.data.list||[]).find((function(e){return e.performanceId===+d}))||{},l=f.dataSeed,m=f.tagSeed;m&&this.setTag("movie",m),l&&this.stats(l.bid,l.val_lab)}},countDownEnd:function(t){var r=t.detail.performanceId,a=this.data.robPerfs,i=a.findIndex((function(e){return e.performanceId===r}));if(i>-1){var n=[].concat(e(a));n[i].preSale=0,this.setData({robPerfs:[].concat(e(n))})}}},created:function(){},ready:function(){},detached:function(){},attached:function(){},pageLifetimes:{show:function(){},hide:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/cardProject/index.js'});require("pages/show/list/component/cardProject/index.js");$gwx15_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_6 || [];
function gz$gwx15_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'position-1'])
Z([3,'position-2'])
Z([3,'position-3'])
Z([3,'position-4'])
Z([3,'position-5'])
Z([3,'position-6'])
Z([3,'position-7'])
Z([3,'position-8'])
Z([3,'position-9'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_6=true;
var x=['./pages/show/list/component/componentPosition/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_6_1()
var tKC=_n('view')
var eLC=_n('slot')
_rz(z,eLC,'name',0,e,s,gg)
_(tKC,eLC)
var bMC=_n('slot')
_rz(z,bMC,'name',1,e,s,gg)
_(tKC,bMC)
var oNC=_n('slot')
_rz(z,oNC,'name',2,e,s,gg)
_(tKC,oNC)
var xOC=_n('slot')
_rz(z,xOC,'name',3,e,s,gg)
_(tKC,xOC)
var oPC=_n('slot')
_rz(z,oPC,'name',4,e,s,gg)
_(tKC,oPC)
var fQC=_n('slot')
_rz(z,fQC,'name',5,e,s,gg)
_(tKC,fQC)
var cRC=_n('slot')
_rz(z,cRC,'name',6,e,s,gg)
_(tKC,cRC)
var hSC=_n('slot')
_rz(z,hSC,'name',7,e,s,gg)
_(tKC,hSC)
var oTC=_n('slot')
_rz(z,oTC,'name',8,e,s,gg)
_(tKC,oTC)
_(r,tKC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/componentPosition/index.wxml'] = [$gwx15_XC_6, './pages/show/list/component/componentPosition/index.wxml'];else __wxAppCode__['pages/show/list/component/componentPosition/index.wxml'] = $gwx15_XC_6( './pages/show/list/component/componentPosition/index.wxml' );
	;__wxRoute = "pages/show/list/component/componentPosition/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/componentPosition/index.js";define("pages/show/list/component/componentPosition/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({options:{multipleSlots:!0},properties:{tabs:{type:Array},activeIndex:{type:Number,value:0},num:{type:Number,value:0}},data:{},methods:{},created:function(){},ready:function(){},detached:function(){},attached:function(){},pageLifetimes:{show:function(){},hide:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/componentPosition/index.js'});require("pages/show/list/component/componentPosition/index.js");$gwx15_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
function gz$gwx15_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'prefixTxt']],[[7],[3,'timeArr']]])
Z([[7],[3,'timeArr']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_7=true;
var x=['./pages/show/list/component/count-down-time/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_7_1()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
}
oVC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/count-down-time/index.wxml'] = [$gwx15_XC_7, './pages/show/list/component/count-down-time/index.wxml'];else __wxAppCode__['pages/show/list/component/count-down-time/index.wxml'] = $gwx15_XC_7( './pages/show/list/component/count-down-time/index.wxml' );
	;__wxRoute = "pages/show/list/component/count-down-time/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/count-down-time/index.js";define("pages/show/list/component/count-down-time/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MovieComponent({options:{styleIsolation:"shared"},properties:{time:{type:Number,value:0,observer:function(){this.initTimer()}},prefixTxt:{type:String,value:""},performanceId:{type:Number,value:0},isHasCountTime:{type:Boolean,value:!0}},data:{dotImg:"https://obj.pipi.cn/festatic/common/media/1636710678589-maohao-white.png"},ready:function(){this.initTimer()},detached:function(){this.clearTimer()},methods:{initTimer:function(){clearInterval(this.timer),this.calculate(),this.timer=setInterval(this.calculate.bind(this),1e3)},clearTimer:function(){clearInterval(this.timer),this.timeArr=null},calculate:function(){var t=this.data.time,e=(void 0===t?0:t)-Date.now();if(e>0){var i=Math.floor(e/36e5);e-=60*i*60*1e3;var a=Math.floor(e/6e4);e-=60*a*1e3;var r=Math.floor(e/1e3);this.setData({timeArr:[String(i).padStart(2,"0"),String(a).padStart(2,"0"),String(r).padStart(2,"0")]})}else this.setData({timeArr:null}),clearInterval(this.timer),this.data.performanceId&&this.data.isHasCountTime&&this.triggerEvent("countDownEnd",{performanceId:this.data.performanceId})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/count-down-time/index.js'});require("pages/show/list/component/count-down-time/index.js");$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'calendar-wrap'])
Z([3,'tab-con'])
Z([[7],[3,'showPrisePerfs']])
Z([[2,'&&'],[[7],[3,'showPrisePerfs']],[[7],[3,'showHotSalePerfs']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showPrisePerfs']],[[7],[3,'showHotPerfs']]],[[2,'!'],[[7],[3,'showHotSalePerfs']]]])
Z([[7],[3,'showHotSalePerfs']])
Z([[2,'&&'],[[7],[3,'showHotSalePerfs']],[[7],[3,'showHotPerfs']]])
Z([[7],[3,'showHotPerfs']])
Z([3,'onScrollReport'])
Z([3,'calendar-list-scroll'])
Z([3,'calendar-scroll-view-stats'])
Z([3,'calendarCon'])
Z([3,'true'])
Z([3,'index'])
Z([3,'show'])
Z([[7],[3,'showList']])
Z([3,'performanceId'])
Z([3,'handleClick'])
Z([a,[3,'scroll-view-stats calendar-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]],[[2,'<='],[[6],[[7],[3,'list']],[3,'length']],[1,15]]],[1,'padding'],[1,'']],[3,', '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'show']],[3,'score']],[[2,'!=='],[[6],[[7],[3,'show']],[3,'score']],[1,'0.0']]],[[2,'!=='],[[6],[[7],[3,'show']],[3,'score']],[1,'0']]],[1,'shadow'],[1,'']]])
Z([[7],[3,'show']])
Z([3,'b_movie_0lp3jvyo_mv'])
Z([[6],[[7],[3,'show']],[3,'performanceId']])
Z([[9],[[9],[[9],[[9],[[8],'category_id',[[7],[3,'categoryId']]],[[8],'tab_id',[[2,'+'],[1,'0'],[[7],[3,'activeTab']]]]],[[8],'tab',[[6],[[7],[3,'typeEnums']],[[7],[3,'activeTab']]]]],[[8],'performance_id',[[6],[[7],[3,'show']],[3,'performanceId']]]],[[8],'index',[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'show']],[3,'score']],[[2,'!=='],[[6],[[7],[3,'show']],[3,'score']],[1,'0.0']]],[[2,'!=='],[[6],[[7],[3,'show']],[3,'score']],[1,'0']]])
Z([3,'item-info'])
Z([[2,'!=='],[[6],[[7],[3,'show']],[3,'priceRange']],[1,'价格待定']])
Z([[6],[[7],[3,'show']],[3,'showPriceSuffix']])
Z([[2,'=='],[[6],[[7],[3,'show']],[3,'priceRange']],[1,'价格待定']])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,15]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./pages/show/list/component/goodReads/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
var tYC=_n('view')
_rz(z,tYC,'class',0,e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',1,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,2,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,3,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(eZC,x3C)
if(_oz(z,4,e,s,gg)){x3C.wxVkey=1
}
var o4C=_v()
_(eZC,o4C)
if(_oz(z,5,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(eZC,f5C)
if(_oz(z,6,e,s,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(eZC,c6C)
if(_oz(z,7,e,s,gg)){c6C.wxVkey=1
}
b1C.wxXCkey=1
o2C.wxXCkey=1
x3C.wxXCkey=1
o4C.wxXCkey=1
f5C.wxXCkey=1
c6C.wxXCkey=1
_(tYC,eZC)
var h7C=_mz(z,'scroll-view',['bindscroll',8,'class',1,'id',2,'ref',3,'scrollX',4],[],e,s,gg)
var c9C=_v()
_(h7C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_mz(z,'view',['bind:tap',17,'class',1,'data-item',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5],[],aBD,lAD,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,23,aBD,lAD,gg)){oFD.wxVkey=1
}
var xGD=_n('view')
_rz(z,xGD,'class',24,aBD,lAD,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,25,aBD,lAD,gg)){oHD.wxVkey=1
var cJD=_v()
_(oHD,cJD)
if(_oz(z,26,aBD,lAD,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,27,aBD,lAD,gg)){fID.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(bED,xGD)
oFD.wxXCkey=1
_(tCD,bED)
return tCD
}
c9C.wxXCkey=2
_2z(z,15,o0C,e,s,gg,c9C,'show','index','performanceId')
var o8C=_v()
_(h7C,o8C)
if(_oz(z,28,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(tYC,h7C)
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/goodReads/index.wxml'] = [$gwx15_XC_8, './pages/show/list/component/goodReads/index.wxml'];else __wxAppCode__['pages/show/list/component/goodReads/index.wxml'] = $gwx15_XC_8( './pages/show/list/component/goodReads/index.wxml' );
	;__wxRoute = "pages/show/list/component/goodReads/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/goodReads/index.js";define("pages/show/list/component/goodReads/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../enums"),i=require("../../../../../scripts/show/utils"),a=getApp(),r=require("miniprogram-computed");a.MovieComponent({behaviors:[r],options:{multipleSlots:!0},properties:{categoryName:{type:String,value:""},categoryId:{type:String,value:""},prisePerfs:{type:Array,value:[]},hotSalePerfs:{type:Array,value:[]},hotPerfs:{type:Array,value:[]},titleInfo:{type:Object,value:{}},billObj:{type:Object,value:{}}},data:{topEnums:e.topEnums,activeTab:null,morePostUrlList:[],showList:[],list:[],typeEnums:{1:"好评榜",2:"热销榜",3:"想看榜"}},computed:{showPrisePerfs:function(t){return t.prisePerfs.length>4&&t.titleInfo.priseTitle},showHotSalePerfs:function(t){return t.hotSalePerfs.length>4&&t.titleInfo.hotSaleTitle},showHotPerfs:function(t){return t.hotPerfs.length>4&&t.titleInfo.hotTitle}},observers:{activeTab:function(){this.initList()},prisePerfs:function(){this.tabCheck(),this.initList()},hotSalePerfs:function(){this.tabCheck(),this.initList()},hotPerfs:function(){this.tabCheck(),this.initList()}},methods:{tabCheck:function(){var t=this.data.prisePerfs.length>4?1:this.data.hotSalePerfs.length>4?2:3;this.setData({activeTab:t})},goToTopList:function(){var t=this.data,e=t.categoryName,i=t.categoryId,r=t.typeEnums,o=t.activeTab;this.setTag("movie",{c_6yPP8:{bid:"b_movie_jk1i8psy_mc",category_id:i,category:e,tab_id:"0"+o,tab:r[o]}}),this.stats("b_movie_jk1i8psy_mc",{category_id:i,category:e,tab_id:"0"+this.data.activeTab,tab:r[o]}),a.goto("/pages/showsubs/top-list/index?billBoardCategoryId="+this.data.billObj[this.data.activeTab]+"&billBoardAttrType="+this.data.activeTab)},initList:function(){var e=this,i=[],r=[],o=[];1===this.data.activeTab&&this.data.prisePerfs.length>=4&&(i=this.data.prisePerfs),2===this.data.activeTab&&this.data.hotSalePerfs.length>=4&&(i=this.data.hotSalePerfs),3===this.data.activeTab&&this.data.hotPerfs.length>=4&&(i=this.data.hotPerfs);var s=this.data,n=s.categoryName,c=s.categoryId,h=s.typeEnums,d=s.activeTab;(i=i.map((function(e,i){return t({},e,{posterUrl:e.posterUrl?a.img(e.posterUrl,{w:152,h:204}):a.img("https://obj.pipi.cn/festatic/common/image/f46ef89feb37e9f8ba256e5a8ef9eafe.png",{w:152,h:204}),tagSeed:{c_6yPP8:{bid:"b_movie_0lp3jvyo_mc",index:i,category_id:c,category:n,tab_id:"0"+d,tab:h[d],performance_id:e.performanceId}},dataSeed:{bid:"b_movie_0lp3jvyo_mc",viewBid:"b_movie_0lp3jvyo_mv",index:i,category_id:c,category:n,tab_id:"0"+d,tab:h[d],performance_id:e.performanceId}})}))).length>15?(r=i.slice(0,12).map((function(t){return e.initPrice(t)})),o=i.slice(12,16).map((function(t){return t.posterUrl}))):r=[].concat(function(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}(i.map((function(t){return e.initPrice(t)})))),this.setData({list:i,showList:r,morePostUrlList:o})},handleClick:function(t){var e=t.currentTarget.dataset.item,r=e.performanceId,o=e.dataSeed,s=void 0===o?{}:o,n=e.tagSeed,c=e.jumpDetailUrl,h=void 0===c?"":c,d=s.category_id,l=s.category,p=s.tab_id,f=s.tab,g=s.index,u=s.performance_id;n&&this.setTag("movie",n),r&&(this.stats("b_movie_0lp3jvyo_mc",{category_id:d,category:l,tab_id:p,tab:f,index:g,performance_id:u}),a.goto(h?(0,i.transformShowDetailUrl)(h):"/pages/show/detail/index?id="+r))},switchActiveTab:function(t){var e=t.currentTarget.dataset.index,i=this.data,r=i.categoryName,o=i.categoryId,s=i.typeEnums;this.setData({activeTab:Number(e)}),this.setTag("movie",{c_6yPP8:{bid:"b_movie_962cch2g_mc",tab_id:"0"+e,tab:s[e]}}),this.stats("b_movie_962cch2g_mc",{category:r,category_id:o,tab_id:"0"+e,tab:s[e]}),a.page().viewReport()},initPrice:function(t){return t.priceRange&&"价格待定"!==t.priceRange&&t.priceRange.split("-").length>1&&(t.showPriceSuffix=!0),t},onScrollReport:function(){a.page().onScrollView()}},detached:function(){},attached:function(){},pageLifetimes:{show:function(){},hide:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/goodReads/index.js'});require("pages/show/list/component/goodReads/index.js");$gwx15_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_9 || [];
function gz$gwx15_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_9=true;
var x=['./pages/show/list/component/info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_9_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/info/index.wxml'] = [$gwx15_XC_9, './pages/show/list/component/info/index.wxml'];else __wxAppCode__['pages/show/list/component/info/index.wxml'] = $gwx15_XC_9( './pages/show/list/component/info/index.wxml' );
	;__wxRoute = "pages/show/list/component/info/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/info/index.js";define("pages/show/list/component/info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),(0,require("../common/component").VantComponent)({props:{dot:Boolean,info:null,customStyle:String}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/info/index.js'});require("pages/show/list/component/info/index.js");$gwx15_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_10 || [];
function gz$gwx15_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScrollReport'])
Z([3,'list-con'])
Z([3,'true'])
Z([3,'show'])
Z([[7],[3,'list']])
Z([3,'projectId'])
Z([3,'itemClick'])
Z([3,'scroll-view-stats show-item'])
Z([[7],[3,'show']])
Z([[6],[[6],[[7],[3,'show']],[3,'dataSeed']],[3,'val_lab']])
Z([3,'b_movie_qwgf22ru_mv'])
Z([3,'poster-wrapper'])
Z([[6],[[7],[3,'show']],[3,'cityName']])
Z([[2,'&&'],[[6],[[7],[3,'show']],[3,'celebrityVos']],[[2,'>'],[[6],[[6],[[7],[3,'show']],[3,'celebrityVos']],[3,'length']],[1,0]]])
Z([3,'item-info'])
Z([[2,'==='],[[6],[[7],[3,'show']],[3,'saleTagType']],[1,2]])
Z([[2,'==='],[[6],[[7],[3,'show']],[3,'saleTagType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_10=true;
var x=['./pages/show/list/component/must-see-shows/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_10_1()
var oND=_mz(z,'scroll-view',['scrollX',-1,'bindscroll',0,'class',1,'scrollWithAnimation',1],[],e,s,gg)
var lOD=_v()
_(oND,lOD)
var aPD=function(eRD,tQD,bSD,gg){
var xUD=_mz(z,'view',['bind:tap',6,'class',1,'data-item',2,'data-val_lab',3,'data-view_bid',4],[],eRD,tQD,gg)
var oVD=_n('view')
_rz(z,oVD,'class',11,eRD,tQD,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,12,eRD,tQD,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,13,eRD,tQD,gg)){cXD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
_(xUD,oVD)
var hYD=_n('view')
_rz(z,hYD,'class',14,eRD,tQD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,15,eRD,tQD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,16,eRD,tQD,gg)){c1D.wxVkey=1
}
oZD.wxXCkey=1
c1D.wxXCkey=1
_(xUD,hYD)
_(bSD,xUD)
return bSD
}
lOD.wxXCkey=2
_2z(z,4,aPD,e,s,gg,lOD,'show','index','projectId')
_(r,oND)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/must-see-shows/index.wxml'] = [$gwx15_XC_10, './pages/show/list/component/must-see-shows/index.wxml'];else __wxAppCode__['pages/show/list/component/must-see-shows/index.wxml'] = $gwx15_XC_10( './pages/show/list/component/must-see-shows/index.wxml' );
	;__wxRoute = "pages/show/list/component/must-see-shows/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/must-see-shows/index.js";define("pages/show/list/component/must-see-shows/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../../scripts/show/utils"),e=getApp(),i=require("miniprogram-computed");e.MovieComponent({behaviors:[i],options:{multipleSlots:!0},properties:{list:{type:Array,value:[]}},data:{},computed:{},methods:{itemClick:function(i){var o=i.currentTarget.dataset.item,r=o.projectId,a=o.dataSeed,s=o.jumpDetailUrl,n=void 0===s?"":s;r&&(this.stats("b_movie_qwgf22ru_mc",a.val_lab),e.goto(n?(0,t.transformShowDetailUrl)(n):"/pages/show/detail/index?id="+r))},onScrollReport:function(){e.page().onScrollView()}},lifetimes:{attached:function(){}},pageLifetimes:{show:function(){},hide:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/must-see-shows/index.js'});require("pages/show/list/component/must-see-shows/index.js");$gwx15_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_11 || [];
function gz$gwx15_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'calendar-wrap scroll-view-stats'])
Z([3,'b_movie_upcg2jpg_mv'])
Z([[8],'category_id',[[7],[3,'categoryId']]])
Z([3,'tab-con'])
Z([[7],[3,'showDiscountPerfs']])
Z([[2,'&&'],[[7],[3,'showDiscountPerfs']],[[7],[3,'showEarlyBirdPerfs']]])
Z([[7],[3,'showEarlyBirdPerfs']])
Z([3,'onScrollReport'])
Z([3,'calendar-list-scroll'])
Z([3,'calendar-scroll-view-stats'])
Z([3,'calendarCon'])
Z([3,'true'])
Z([3,'show'])
Z([[7],[3,'showList']])
Z([3,'performanceId'])
Z([3,'handleClick'])
Z([a,[3,'scroll-view-stats calendar-item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'showList']],[3,'length']],[1,1]]],[[2,'<='],[[6],[[7],[3,'list']],[3,'length']],[1,15]]],[1,'padding'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'show']],[3,'score']],[[2,'!=='],[[6],[[7],[3,'show']],[3,'score']],[1,'0.0']]],[[2,'!=='],[[6],[[7],[3,'show']],[3,'score']],[1,'0']]],[1,'shadow'],[1,'']]])
Z([[7],[3,'show']])
Z([[7],[3,'index']])
Z([3,'b_movie_e8whjq56_mv'])
Z([[6],[[7],[3,'show']],[3,'performanceId']])
Z([[9],[[9],[[8],'category_id',[[7],[3,'categoryId']]],[[8],'index',[[7],[3,'index']]]],[[8],'performance_id',[[6],[[7],[3,'show']],[3,'performanceId']]]])
Z([3,'poster-wrapper'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'show']],[3,'score']],[[2,'!='],[[6],[[7],[3,'show']],[3,'score']],[1,'0.0']]],[[2,'!='],[[6],[[7],[3,'show']],[3,'score']],[1,'0']]])
Z([[6],[[7],[3,'show']],[3,'cityName']])
Z([3,'item-info'])
Z([[2,'!=='],[[6],[[7],[3,'show']],[3,'priceRange']],[1,'价格待定']])
Z([[6],[[7],[3,'show']],[3,'showPriceSuffix']])
Z([[2,'=='],[[6],[[7],[3,'show']],[3,'priceRange']],[1,'价格待定']])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,15]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_11=true;
var x=['./pages/show/list/component/preferentialFloor/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_11_1()
var l3D=_mz(z,'view',['class',0,'data-view_bid',1,'data-view_lab',1],[],e,s,gg)
var a4D=_n('view')
_rz(z,a4D,'class',3,e,s,gg)
var t5D=_v()
_(a4D,t5D)
if(_oz(z,4,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(a4D,e6D)
if(_oz(z,5,e,s,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(a4D,b7D)
if(_oz(z,6,e,s,gg)){b7D.wxVkey=1
}
t5D.wxXCkey=1
e6D.wxXCkey=1
b7D.wxXCkey=1
_(l3D,a4D)
var o8D=_mz(z,'scroll-view',['bindscroll',7,'class',1,'id',2,'ref',3,'scrollX',4],[],e,s,gg)
var o0D=_v()
_(o8D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_mz(z,'view',['bind:tap',15,'class',1,'data-item',2,'data-item_index',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],hCE,cBE,gg)
var lGE=_n('view')
_rz(z,lGE,'class',22,hCE,cBE,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,23,hCE,cBE,gg)){aHE.wxVkey=1
}
var tIE=_v()
_(lGE,tIE)
if(_oz(z,24,hCE,cBE,gg)){tIE.wxVkey=1
}
aHE.wxXCkey=1
tIE.wxXCkey=1
_(oFE,lGE)
var eJE=_n('view')
_rz(z,eJE,'class',25,hCE,cBE,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,26,hCE,cBE,gg)){bKE.wxVkey=1
var xME=_v()
_(bKE,xME)
if(_oz(z,27,hCE,cBE,gg)){xME.wxVkey=1
}
xME.wxXCkey=1
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,28,hCE,cBE,gg)){oLE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
_(oFE,eJE)
_(oDE,oFE)
return oDE
}
o0D.wxXCkey=2
_2z(z,13,fAE,e,s,gg,o0D,'show','index','performanceId')
var x9D=_v()
_(o8D,x9D)
if(_oz(z,29,e,s,gg)){x9D.wxVkey=1
}
x9D.wxXCkey=1
_(l3D,o8D)
_(r,l3D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/preferentialFloor/index.wxml'] = [$gwx15_XC_11, './pages/show/list/component/preferentialFloor/index.wxml'];else __wxAppCode__['pages/show/list/component/preferentialFloor/index.wxml'] = $gwx15_XC_11( './pages/show/list/component/preferentialFloor/index.wxml' );
	;__wxRoute = "pages/show/list/component/preferentialFloor/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/preferentialFloor/index.js";define("pages/show/list/component/preferentialFloor/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../../../../scripts/show/utils"),i=getApp(),a=require("miniprogram-computed");i.MovieComponent({behaviors:[a],options:{multipleSlots:!0},properties:{categoryName:{type:String,value:""},categoryId:{type:String,value:""},discountPerfs:{type:Array,value:[]},earlyBirdPerfs:{type:Array,value:[]},titleInfo:{type:Object,default:function(){return{}}}},data:{activeTab:null,morePostUrlList:[],showList:[],list:[]},computed:{showDiscountPerfs:function(t){return t.discountPerfs.length>4&&t.titleInfo.discountTitle},showEarlyBirdPerfs:function(t){return t.earlyBirdPerfs.length>4&&t.titleInfo.earlyTitle}},observers:{discountPerfs:function(){this.tabCheck(),this.initList()},earlyBirdPerfs:function(){this.tabCheck(),this.initList()},activeTab:function(){this.initList()}},methods:{tabCheck:function(){var t=this.data.discountPerfs.length>4?1:2;this.setData({activeTab:t})},initList:function(){var e=this,a=[],r=[];if(1===this.data.activeTab&&this.data.discountPerfs.length>=4&&(a=this.data.discountPerfs),2===this.data.activeTab&&this.data.earlyBirdPerfs.length>=4&&(a=this.data.earlyBirdPerfs),(a=a.map((function(a,r){return t({},a,{posterUrl:a.posterUrl?i.img(a.posterUrl,{w:152,h:204}):i.img("https://obj.pipi.cn/festatic/common/image/f46ef89feb37e9f8ba256e5a8ef9eafe.png",{w:152,h:204}),dataSeed:{bid:"b_movie_e8whjq56_mc",viewBid:"b_movie_e8whjq56_mv",valLab:{category_id:e.data.categoryId,index:r,performance_id:a.performanceId}}})}))).length>15){r=a.slice(0,12).map((function(t){return e.initPrice(t)}));var n=a.slice(12,16).map((function(t){return t.posterUrl}));this.setData({list:a,showList:r,morePostUrlList:n})}else r=[].concat(function(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}(a.map((function(t){return e.initPrice(t)})))),this.setData({showList:r});i.page().viewReport()},handleToMore:function(t){var e=t.currentTarget.dataset.index,i=this.data,a=i.categoryName,r=i.categoryId,n=i.activeTab;1==e&&this.setTag("movie",{c_6yPP8:{bid:"b_movie_fxrwd5c0_mc",category:a,category_id:r,tab_id:"0"+n}}),this.stats(1==e?"b_movie_fxrwd5c0_mc":"b_movie_w84co7z5_mv",{category_id:r,tab_id:"0"+n}),this.triggerEvent("toMore",this.data.activeTab)},handleClick:function(t){var a=this.data,r=a.categoryName,n=a.categoryId,o=t.currentTarget.dataset.item_index,s=t.currentTarget.dataset.item,c=s.performanceId,d=(s.dataSeed,s.jumpDetailUrl),f=void 0===d?"":d;c&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_e8whjq56_mc",category:r,category_id:n,index:o,performance_id:c}}),this.stats("b_movie_e8whjq56_mc",{category_id:n,index:o,performance_id:c}),i.goto(f?(0,e.transformShowDetailUrl)(f):"/pages/show/detail/index?id="+c))},switchActiveTab:function(t){var e=t.currentTarget.dataset.index;this.setData({activeTab:Number(e)}),this.setTag("movie",{c_6yPP8:{bid:"b_movie_3ysp5z8u_mc",tab_id:"0"+e,tab:1===e?"限时优惠":"早鸟票"}}),this.stats("b_movie_3ysp5z8u_mc",{custom:{tab_id:"0"+e,tab:1===e?"限时优惠":"早鸟票"}})},initPrice:function(t){return t.priceRange&&"价格待定"!==t.priceRange&&t.priceRange.split("-").length>1&&(t.showPriceSuffix=!0),t},onScrollReport:function(){i.page().onScrollView()}},lifetimes:{attached:function(){}},pageLifetimes:{show:function(){},hide:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/preferentialFloor/index.js'});require("pages/show/list/component/preferentialFloor/index.js");$gwx15_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_12 || [];
function gz$gwx15_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[7],[3,'countTimeH']],[[7],[3,'countTimeM']]],[[7],[3,'countTimeS']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_12=true;
var x=['./pages/show/list/component/show-count-down/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_12_1()
var fOE=_v()
_(r,fOE)
if(_oz(z,0,e,s,gg)){fOE.wxVkey=1
}
fOE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/show-count-down/index.wxml'] = [$gwx15_XC_12, './pages/show/list/component/show-count-down/index.wxml'];else __wxAppCode__['pages/show/list/component/show-count-down/index.wxml'] = $gwx15_XC_12( './pages/show/list/component/show-count-down/index.wxml' );
	;__wxRoute = "pages/show/list/component/show-count-down/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/show-count-down/index.js";define("pages/show/list/component/show-count-down/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../../../scripts/utils");getApp().MovieComponent({properties:{endTime:{type:Number,required:!0},currentTime:{type:Number,required:!0}},data:{interval:null,countTime:0,countTimeH:"",countTimeM:"",countTimeS:"",saleTime:""},attached:function(){if(this.setData({countTime:this.data.endTime-this.data.currentTime}),this.data.endTime>this.data.currentTime&&this.data.countTime<864e5){this.startCountTime();var e=(0,t.formatDate)(this.data.endTime,"hh:mm:ss"),a=(0,t.distanceDays)(new Date,this.data.endTime);e=e.slice(0,5),e=1===a?"明天 "+e+" 开抢":"今天 "+e+" 开抢",this.setData({saleTime:e})}},detached:function(){this.data.interval&&(clearInterval(this.data.interval),this.data.interval=null)},methods:{startCountTime:function(){var t=this;clearInterval(this.data.interval);var e=setInterval((function(){t.setData({countTime:t.data.countTime-1e3}),t.initCountDownStr(t.data.countTime),t.data.countTime<=0&&(clearInterval(t.data.interval),clearInterval(e),t.triggerEvent("onCountDownFinish"))}),1e3);this.setData({interval:e})},initCountDownStr:function(t){var e,a,i;e=Math.floor(t/36e5),a=Math.floor((t-60*e*60*1e3)/6e4),i=Math.floor((t-60*e*60*1e3-60*a*1e3)/1e3),this.setData({countTimeH:e<10?"0"+e:e,countTimeM:a<10?"0"+a:a,countTimeS:i<10?"0"+i:i})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/show-count-down/index.js'});require("pages/show/list/component/show-count-down/index.js");$gwx15_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_13 || [];
function gz$gwx15_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapNavi'])
Z([3,'clearfix scroll-view-stats show'])
Z([[2,'+'],[[7],[3,'index']],[1,1]])
Z([[6],[[7],[3,'show']],[3,'performanceId']])
Z([[7],[3,'show']])
Z([3,'b_movie_ie7q7zy7_mv'])
Z([[7],[3,'view_lab']])
Z([3,'none'])
Z([[7],[3,'listActivityTagUrl']])
Z([3,'show-info'])
Z(z[9])
Z([3,'show-name'])
Z([[7],[3,'showExclusiveAgentIcon']])
Z([[7],[3,'showGeneralAgentIcon']])
Z([3,'starAndTop'])
Z([[6],[[7],[3,'show']],[3,'star']])
Z([[6],[[7],[3,'show']],[3,'score']])
Z(z[15])
Z([[2,'&&'],[[7],[3,'showTopInfo']],[[6],[[7],[3,'show']],[3,'billBoardVO']]])
Z(z[15])
Z([[2,'&&'],[[6],[[7],[3,'show']],[3,'celebrityRelationVOS']],[[2,'>'],[[6],[[6],[[7],[3,'show']],[3,'celebrityRelationVOS']],[3,'length']],[1,0]]])
Z(z[3])
Z([[6],[[7],[3,'show']],[3,'celebrityRelationVOS']])
Z([3,'show-info-tag'])
Z(z[23])
Z([[7],[3,'showSaleLabel']])
Z([[7],[3,'showXZGP']])
Z([[2,'!'],[[7],[3,'showXZGP']]])
Z([[7],[3,'showPrice']])
Z([[2,'||'],[[2,'!='],[[6],[[7],[3,'show']],[3,'priceRange']],[1,'价格待定']],[[2,'&&'],[[6],[[7],[3,'show']],[3,'promotionVO']],[[6],[[6],[[7],[3,'show']],[3,'promotionVO']],[3,'minSellPrice']]]])
Z([[2,'&&'],[[7],[3,'showDiscountInfo']],[[2,'!'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'show']],[3,'promotionVO']],[[6],[[6],[[7],[3,'show']],[3,'promotionVO']],[3,'promotionTags']]],[[6],[[6],[[6],[[7],[3,'show']],[3,'promotionVO']],[3,'promotionTags']],[3,'length']]]]])
Z([3,'show-discount'])
Z([[7],[3,'showAssemble']])
Z([[7],[3,'showSet']])
Z([[7],[3,'showSingle']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showAssemble']]],[[2,'!'],[[7],[3,'showSet']]]],[[2,'!'],[[7],[3,'showSingle']]]],[[6],[[7],[3,'show']],[3,'relationGroupPurchaseVO']]])
Z([[2,'&&'],[[7],[3,'showDiscountInfo']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'show']],[3,'promotionVO']],[[6],[[6],[[7],[3,'show']],[3,'promotionVO']],[3,'promotionTags']]],[[6],[[6],[[6],[[7],[3,'show']],[3,'promotionVO']],[3,'promotionTags']],[3,'length']]]])
Z([[2,'&&'],[[6],[[7],[3,'show']],[3,'relationGroupPurchaseVO']],[[7],[3,'showGroupInfo']]])
Z([3,'onGroupCountDownFinish'])
Z([[2,'?:'],[[7],[3,'showDiscountInfo']],[1,''],[1,'marginTop']])
Z([[6],[[7],[3,'show']],[3,'relationGroupPurchaseVO']])
Z([1,true])
Z([[2,'?:'],[[6],[[7],[3,'show']],[3,'relationGroupPurchaseVO']],[[6],[[6],[[7],[3,'show']],[3,'relationGroupPurchaseVO']],[3,'dealId']],[1,'']])
Z([[7],[3,'showCountTimeDown']])
Z([3,'onCountDownFinish'])
Z([[7],[3,'currentTime']])
Z([[6],[[6],[[7],[3,'show']],[3,'saleRemindVO']],[3,'onSaleTime']])
Z([[2,'+'],[[2,'+'],[[6],[[7],[3,'show']],[3,'performanceId']],[1,'-']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_13=true;
var x=['./pages/show/list/component/show-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_13_1()
var hQE=_mz(z,'view',['catchtap',0,'class',1,'data-index',1,'data-performance-id',2,'data-show',3,'data-view_bid',4,'data-view_lab',5,'hoverClass',6],[],e,s,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,8,e,s,gg)){oRE.wxVkey=1
}
var tWE=_mz(z,'view',['class',9,'id',1],[],e,s,gg)
var eXE=_n('view')
var oZE=_n('view')
_rz(z,oZE,'class',11,e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,12,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,13,e,s,gg)){o2E.wxVkey=1
}
x1E.wxXCkey=1
o2E.wxXCkey=1
_(eXE,oZE)
var f3E=_n('view')
_rz(z,f3E,'class',14,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,15,e,s,gg)){c4E.wxVkey=1
var o6E=_mz(z,'star',['score',16,'star',1],[],e,s,gg)
_(c4E,o6E)
}
var h5E=_v()
_(f3E,h5E)
if(_oz(z,18,e,s,gg)){h5E.wxVkey=1
var c7E=_v()
_(h5E,c7E)
if(_oz(z,19,e,s,gg)){c7E.wxVkey=1
}
c7E.wxXCkey=1
}
c4E.wxXCkey=1
c4E.wxXCkey=3
h5E.wxXCkey=1
_(eXE,f3E)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,20,e,s,gg)){bYE.wxVkey=1
var o8E=_mz(z,'artist-row',['id',21,'list',1],[],e,s,gg)
_(bYE,o8E)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
_(tWE,eXE)
var l9E=_mz(z,'view',['class',23,'id',1],[],e,s,gg)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,25,e,s,gg)){a0E.wxVkey=1
var eBF=_v()
_(a0E,eBF)
if(_oz(z,26,e,s,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(a0E,bCF)
if(_oz(z,27,e,s,gg)){bCF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
}
var tAF=_v()
_(l9E,tAF)
if(_oz(z,28,e,s,gg)){tAF.wxVkey=1
var oDF=_v()
_(tAF,oDF)
if(_oz(z,29,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
}
a0E.wxXCkey=1
tAF.wxXCkey=1
_(tWE,l9E)
_(hQE,tWE)
var cSE=_v()
_(hQE,cSE)
if(_oz(z,30,e,s,gg)){cSE.wxVkey=1
var xEF=_n('view')
_rz(z,xEF,'class',31,e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,32,e,s,gg)){oFF.wxVkey=1
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,33,e,s,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(xEF,cHF)
if(_oz(z,34,e,s,gg)){cHF.wxVkey=1
}
var hIF=_v()
_(xEF,hIF)
if(_oz(z,35,e,s,gg)){hIF.wxVkey=1
}
oFF.wxXCkey=1
fGF.wxXCkey=1
cHF.wxXCkey=1
hIF.wxXCkey=1
_(cSE,xEF)
}
var oTE=_v()
_(hQE,oTE)
if(_oz(z,36,e,s,gg)){oTE.wxVkey=1
}
var lUE=_v()
_(hQE,lUE)
if(_oz(z,37,e,s,gg)){lUE.wxVkey=1
var oJF=_mz(z,'group-info',['bind:onCountDownFinish',38,'customClass',1,'groupInfo',2,'isNewCategory',3,'key',4],[],e,s,gg)
_(lUE,oJF)
}
var aVE=_v()
_(hQE,aVE)
if(_oz(z,43,e,s,gg)){aVE.wxVkey=1
var cKF=_mz(z,'show-count-down',['bind:onCountDownFinish',44,'currentTime',1,'endTime',2,'key',3],[],e,s,gg)
_(aVE,cKF)
}
oRE.wxXCkey=1
cSE.wxXCkey=1
oTE.wxXCkey=1
lUE.wxXCkey=1
lUE.wxXCkey=3
aVE.wxXCkey=1
aVE.wxXCkey=3
_(r,hQE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/show-item/index.wxml'] = [$gwx15_XC_13, './pages/show/list/component/show-item/index.wxml'];else __wxAppCode__['pages/show/list/component/show-item/index.wxml'] = $gwx15_XC_13( './pages/show/list/component/show-item/index.wxml' );
	;__wxRoute = "pages/show/list/component/show-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/show-item/index.js";define("pages/show/list/component/show-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var i=[],o=!0,n=!1,r=void 0;try{for(var a,s=e[Symbol.iterator]();!(o=(a=s.next()).done)&&(i.push(a.value),!t||i.length!==t);o=!0);}catch(e){n=!0,r=e}finally{try{!o&&s.return&&s.return()}finally{if(n)throw r}}return i}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},t=require("../../../../../scripts/show/utils"),i=require("miniprogram-computed"),o={1:"cancel",2:"delay",3:"partial-delay",4:"partial-cancel",5:"delay-cancel",6:"delay-cancel"},n={1:"pre",2:"yu",3:"ticketing",4:"soldout",5:"remove",11:"will-pre"},r=getApp();r.MovieComponent({behaviors:[i],properties:{show:{type:Object,observer:function(e){var t=this,i=e.exclusive,o=e.generalAgent,n=e.seatType,a=e.unusualSaleStatus,s=e.performanceLabelVO.saleLabel,c=e.projectExtendVO,l=e.priceRange,u=e.posterUrl,p=e.categoryId,h=e.promotionVO,m=e.priceRangeType,w=e.saleRemindVO,d=this.getTagType(s,a),f=c.maxDiscSetTicketId,g=c.maxDiscAssembleTicketId,T=c.maxDiscSingleTicketId,v=!!i,y=!v&&!!o,D=!a&&!!n&&0!==n&&[2,3].includes(s),S=5!==s,x=(1!=m||h&&h.minSellPrice?[1,11,2,3]:[2,3]).includes(s)&&(f||g||T||h&&h.promotionTags),b=14===p,P=14!==p,I=r.img(u,{w:168,h:228});e.marketingTagUrl=r.img(e.marketingTagUrl,{w:192,h:48});var C={index:this.data.index,custom:{performance_id:e.performanceId}};this.setData({view_lab:C,price:l,showExclusiveAgentIcon:v,showGeneralAgentIcon:y,showXZGP:D,projectExtendVO:c,showPrice:S,showAssemble:!!g,showSet:!!f,showSingle:!!T,showDiscountInfo:x,tagType:d,formatPosterUrl:I,showSaleLabel:P,isGameProject:b},(function(){t.initCountDownTime(w),t.getComputePrice(),t.initPrice()}))}},index:{type:Number},redir:{type:Boolean},showTopInfo:{type:Boolean,value:!1}},lifetimes:{attached:function(){}},computed:{listActivityTagUrl:function(e){return!(!e.show||!e.show.couponActivityTagVO)&&e.show.couponActivityTagVO.listActivityTagUrl}},data:{view_lab:null,price:"",computePrice:null,lowprice:null,lowpriceSuffic:"",showAssemble:!1,showSet:!1,showSingle:!1,priceSuffix:"元",tagType:"",showSaleLabel:!0,isGameProject:!1,showGroupInfo:!0,typeMapToText:{1:"早鸟",2:"折扣",3:"套票",4:"满折",5:"满减",6:"满减"},currentTime:void 0,showCountTimeDown:!1},methods:{initCountDownTime:function(e){if(e&&e.needCountDown&&e.onSaleTime){var t=(new Date).getTime();e.onSaleTime-t>0&&e.onSaleTime-t<=864e5?this.setData({currentTime:(new Date).getTime(),showCountTimeDown:!0,showSaleLabel:!1}):this.setData({showCountTimeDown:!1})}else this.setData({showCountTimeDown:!1})},getWidth:function(e){var t=this;return new Promise((function(i){wx.createSelectorQuery().in(t).select(e).boundingClientRect((function(e){i(e&&e.width||0)})).exec()}))},getComputePrice:function(){var t=this,i=this.data,o=i.price,n=(i.priceSuffix,i.computePrice);Promise.all(["#show-info","#show-info-tag"].map((function(e){return t.getWidth(e)}))).then((function(i){var r=e(i,2);r[0]<=r[1]+3?t.setData({computePrice:o.split("-")[0],priceSuffix:"起"}):n!==o&&t.setData({computePrice:o})}))},initPrice:function(){var e=this.data.show,t=e.priceRange,i=e.lowestPrice,o=e.promotionVO;this.setData({lowprice:o&&o.minSellPrice?o.minSellPrice:"价格待定"===t?"价格待定":i,lowpriceSuffic:t&&t.split("-").length>1?"起":""})},onTapNavi:function(e){var i=e.currentTarget.dataset,o=i.performanceId,n=(i.index,i.show),r=this.data,a=r.redir,s=r.index,c=n.jumpDetailUrl?(0,t.transformShowDetailUrl)(n.jumpDetailUrl):"/pages/show/detail/index?id="+n.performanceId;a?wx.redirectTo({url:c}):wx.navigateTo({url:c}),this.triggerEvent("showItemClick",{performanceId:o,index:s,show:n})},getTagType:function(e,t){return t&&o[t]?o[t]:n[e]||""},onGroupCountDownFinish:function(){this.setData({showGroupInfo:!1})},onCountDownFinish:function(){this.setData({showCountTimeDown:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/show-item/index.js'});require("pages/show/list/component/show-item/index.js");$gwx15_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_14 || [];
function gz$gwx15_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_14=true;
var x=['./pages/show/list/component/sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_14_1()
var lMF=_n('slot')
_(r,lMF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/sticky/index.wxml'] = [$gwx15_XC_14, './pages/show/list/component/sticky/index.wxml'];else __wxAppCode__['pages/show/list/component/sticky/index.wxml'] = $gwx15_XC_14( './pages/show/list/component/sticky/index.wxml' );
	;__wxRoute = "pages/show/list/component/sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/sticky/index.js";define("pages/show/list/component/sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/utils"),e=require("../common/component"),o=require("../common/validator"),i=require("../mixins/page-scroll");(0,e.VantComponent)({props:{zIndex:{type:Number,value:99},offsetTop:{type:Number,value:0,observer:"onScroll"},disabled:{type:Boolean,observer:"onScroll"},container:{type:null,observer:"onScroll"},scrollTop:{type:null,observer:function(t){this.onScroll({scrollTop:t})}}},mixins:[(0,i.pageScrollMixin)((function(t){null==this.data.scrollTop&&this.onScroll(t)}))],data:{height:0,fixed:!1,transform:0},mounted:function(){this.onScroll()},methods:{onScroll:function(e){var i=this,r=(void 0===e?{}:e).scrollTop,n=this.data,s=n.container,a=n.offsetTop;return n.disabled?void this.setDataAfterDiff({fixed:!1,transform:0}):(this.scrollTop=r||this.scrollTop,"function"==typeof s?void Promise.all([(0,t.getRect)(this,".van-sticky"),this.getContainerRect()]).then((function(t){var e=t[0],o=t[1];e&&o&&(a+e.height>o.height+o.top?i.setDataAfterDiff({fixed:!1,transform:o.height-e.height}):a>=e.top?i.setDataAfterDiff({fixed:!0,height:e.height,transform:0}):i.setDataAfterDiff({fixed:!1,transform:0}))})):void(0,t.getRect)(this,".van-sticky").then((function(t){(0,o.isDef)(t)&&(a>=t.top?(i.setDataAfterDiff({fixed:!0,height:t.height}),i.transform=0):i.setDataAfterDiff({fixed:!1}))})))},setDataAfterDiff:function(t){var e=this;wx.nextTick((function(){var o=Object.keys(t).reduce((function(o,i){return t[i]!==e.data[i]&&(o[i]=t[i]),o}),{});Object.keys(o).length>0&&e.setData(o),e.$emit("scroll",{scrollTop:e.scrollTop,isFixed:t.fixed||e.data.fixed})}))},getContainerRect:function(){var t=this.data.container();return new Promise((function(e){return t.boundingClientRect(e).exec()}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/sticky/index.js'});require("pages/show/list/component/sticky/index.js");$gwx15_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_15 || [];
function gz$gwx15_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldRender']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_15=true;
var x=['./pages/show/list/component/tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_15_1()
var tOF=_v()
_(r,tOF)
if(_oz(z,0,e,s,gg)){tOF.wxVkey=1
var ePF=_n('slot')
_(tOF,ePF)
}
tOF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/tab/index.wxml'] = [$gwx15_XC_15, './pages/show/list/component/tab/index.wxml'];else __wxAppCode__['pages/show/list/component/tab/index.wxml'] = $gwx15_XC_15( './pages/show/list/component/tab/index.wxml' );
	;__wxRoute = "pages/show/list/component/tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/tab/index.js";define("pages/show/list/component/tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../common/relation");(0,require("../common/component").VantComponent)({relation:(0,e.useParent)("tabs"),props:{dot:{type:Boolean,observer:"update"},info:{type:null,observer:"update"},title:{type:String,observer:"update"},disabled:{type:Boolean,observer:"update"},titleStyle:{type:String,observer:"update"},name:{type:null,value:""}},data:{active:!1},methods:{getComputedName:function(){return""!==this.data.name?this.data.name:this.index},updateRender:function(e,t){var a=t.data;this.inited=this.inited||e,this.setData({active:e,shouldRender:this.inited||!a.lazyRender,shouldShow:e||a.animated})},update:function(){this.parent&&this.parent.updateTabs()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/tab/index.js'});require("pages/show/list/component/tab/index.js");$gwx15_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_16 || [];
function gz$gwx15_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs']],[[4],[[5],[[7],[3,'type']]]]]]])
Z([3,'onTouchScroll'])
Z([[7],[3,'container']])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([[7],[3,'zIndex']])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__wrap']],[[8],'scrollable',[[7],[3,'scrollable']]]]],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'line']],[[7],[3,'border']]],[1,'van-hairline--top-bottom'],[1,'']]])
Z([3,'nav-left'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__nav']],[[4],[[5],[[5],[[7],[3,'type']]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]],[3,' nav-class']])
Z([[12],[[6],[[7],[3,'computed']],[3,'navStyle']],[[5],[[5],[[7],[3,'color']]],[[7],[3,'type']]]])
Z([[2,'==='],[[7],[3,'type']],[1,'line']])
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'onTap'])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'tabClass']],[[5],[[5],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[7],[3,'ellipsis']]]],z[6][2],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tab']],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]])
Z([[7],[3,'index']])
Z([[12],[[6],[[7],[3,'computed']],[3,'tabStyle']],[[5],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'ellipsis',[[7],[3,'ellipsis']]]],[[8],'color',[[7],[3,'color']]]],[[8],'type',[[7],[3,'type']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'titleActiveColor',[[7],[3,'titleActiveColor']]]],[[8],'titleInactiveColor',[[7],[3,'titleInactiveColor']]]],[[8],'swipeThreshold',[[7],[3,'swipeThreshold']]]],[[8],'scrollable',[[7],[3,'scrollable']]]]]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'info']],[1,null]],[[6],[[7],[3,'item']],[3,'dot']]])
Z([3,'van-tab__title__info'])
Z([[6],[[7],[3,'item']],[3,'dot']])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([3,'nav-right'])
Z([3,'onTouchEnd'])
Z(z[22])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'van-tabs__content'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_16=true;
var x=['./pages/show/list/component/tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_16_1()
var oRF=_n('view')
_rz(z,oRF,'class',0,e,s,gg)
var xSF=_mz(z,'van-sticky',['bind:scroll',1,'container',1,'disabled',2,'offsetTop',3,'zIndex',4],[],e,s,gg)
var oTF=_n('view')
_rz(z,oTF,'class',6,e,s,gg)
var fUF=_n('slot')
_rz(z,fUF,'name',7,e,s,gg)
_(oTF,fUF)
var cVF=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,10,e,s,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(cVF,oXF)
var cYF=function(l1F,oZF,a2F,gg){
var e4F=_mz(z,'view',['bind:tap',13,'class',1,'data-index',2,'style',3],[],l1F,oZF,gg)
var b5F=_v()
_(e4F,b5F)
if(_oz(z,17,l1F,oZF,gg)){b5F.wxVkey=1
var o6F=_mz(z,'van-info',['customClass',18,'dot',1,'info',2],[],l1F,oZF,gg)
_(b5F,o6F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
_(a2F,e4F)
return a2F
}
oXF.wxXCkey=4
_2z(z,11,cYF,e,s,gg,oXF,'item','index','index')
hWF.wxXCkey=1
_(oTF,cVF)
var x7F=_n('slot')
_rz(z,x7F,'name',21,e,s,gg)
_(oTF,x7F)
_(xSF,oTF)
_(oRF,xSF)
var o8F=_mz(z,'view',['bind:touchcancel',22,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4],[],e,s,gg)
var f9F=_n('slot')
_(o8F,f9F)
_(oRF,o8F)
_(r,oRF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/component/tabs/index.wxml'] = [$gwx15_XC_16, './pages/show/list/component/tabs/index.wxml'];else __wxAppCode__['pages/show/list/component/tabs/index.wxml'] = $gwx15_XC_16( './pages/show/list/component/tabs/index.wxml' );
	;__wxRoute = "pages/show/list/component/tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/component/tabs/index.js";define("pages/show/list/component/tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../common/component"),e=require("../mixins/touch"),i=require("../common/utils"),n=require("../common/validator"),a=require("../common/relation");(0,t.VantComponent)({mixins:[e.touch],classes:["nav-class","tab-class","tab-active-class","line-class"],relation:(0,a.useChildren)("tab",(function(){this.updateTabs()})),props:{sticky:Boolean,border:Boolean,swipeable:Boolean,titleActiveColor:String,titleInactiveColor:String,color:String,animated:{type:Boolean,observer:function(){var t=this;this.children.forEach((function(e,i){return e.updateRender(i===t.data.currentIndex,t)}))}},lineWidth:{type:null,value:40,observer:"resize"},lineHeight:{type:null,value:-1},active:{type:null,value:0,observer:function(t){t!==this.getCurrentName()&&this.setCurrentIndexByName(t)}},type:{type:String,value:"line"},ellipsis:{type:Boolean,value:!0},duration:{type:Number,value:.3},zIndex:{type:Number,value:1},swipeThreshold:{type:Number,value:5,observer:function(t){this.setData({scrollable:this.children.length>t||!this.data.ellipsis})}},offsetTop:{type:Number,value:0},lazyRender:{type:Boolean,value:!0}},data:{tabs:[],scrollLeft:0,scrollable:!1,currentIndex:0,container:null,skipTransition:!0,scrollWithAnimation:!1,lineOffsetLeft:0},mounted:function(){var t=this;(0,i.requestAnimationFrame)((function(){t.swiping=!0,t.setData({container:function(){return t.createSelectorQuery().select(".van-tabs")}}),t.resize(),t.scrollIntoView()}))},methods:{updateTabs:function(){var t=this.children,e=void 0===t?[]:t,i=this.data;this.setData({tabs:e.map((function(t){return t.data})),scrollable:this.children.length>i.swipeThreshold||!i.ellipsis}),this.setCurrentIndexByName(i.active||this.getCurrentName())},trigger:function(t,e){var i=this.data.currentIndex,a=e||this.children[i];(0,n.isDef)(a)&&this.$emit(t,{index:a.index,name:a.getComputedName(),title:a.data.title})},onTap:function(t){var e=this,n=t.currentTarget.dataset.index,a=this.children[n];a.data.disabled?this.trigger("disabled",a):(this.setCurrentIndex(n),(0,i.nextTick)((function(){e.trigger("click")})))},setCurrentIndexByName:function(t){var e=this.children,i=(void 0===e?[]:e).filter((function(e){return e.getComputedName()===t}));i.length&&this.setCurrentIndex(i[0].index)},setCurrentIndex:function(t){var e=this,a=this.data,r=this.children,s=void 0===r?[]:r;if(!(!(0,n.isDef)(t)||t>=s.length||t<0)&&((0,i.groupSetData)(this,(function(){s.forEach((function(i,n){var a=n===t;a===i.data.active&&i.inited||i.updateRender(a,e)}))})),t!==a.currentIndex)){var o=null!==a.currentIndex;this.setData({currentIndex:t}),(0,i.requestAnimationFrame)((function(){e.resize(),e.scrollIntoView()})),(0,i.nextTick)((function(){e.trigger("input"),o&&e.trigger("change")}))}},getCurrentName:function(){var t=this.children[this.data.currentIndex];if(t)return t.getComputedName()},resize:function(){var t=this;if("line"===this.data.type){var e=this.data,n=e.currentIndex,a=e.ellipsis,r=e.skipTransition;Promise.all([(0,i.getAllRect)(this,".van-tab"),(0,i.getRect)(this,".van-tabs__line")]).then((function(e){var s=e[0],o=void 0===s?[]:s,l=e[1],c=o[n];if(null!=c){var u=o.slice(0,n).reduce((function(t,e){return t+e.width}),0);u+=(c.width-l.width)/2+(a?0:8),t.setData({lineOffsetLeft:u}),t.swiping=!0,r&&(0,i.nextTick)((function(){t.setData({skipTransition:!1})}))}}))}},scrollIntoView:function(){var t=this,e=this.data,n=e.currentIndex,a=e.scrollable,r=e.scrollWithAnimation;a&&Promise.all([(0,i.getAllRect)(this,".van-tab"),(0,i.getRect)(this,".van-tabs__nav")]).then((function(e){var a=e[0],s=e[1],o=a[n],l=a.slice(0,n).reduce((function(t,e){return t+e.width}),0);t.setData({scrollLeft:l-(s.width-o.width)/2}),r||(0,i.nextTick)((function(){t.setData({scrollWithAnimation:!0})}))}))},onTouchScroll:function(t){this.$emit("scroll",t.detail)},onTouchStart:function(t){this.data.swipeable&&this.touchStart(t)},onTouchMove:function(t){this.data.swipeable&&this.swiping&&this.touchMove(t)},onTouchEnd:function(){if(this.data.swipeable&&this.swiping){var t=this,e=t.direction,i=t.deltaX,n=t.offsetX;if("horizontal"===e&&n>=50){var a=this.getAvaiableTab(i);-1!==a&&this.setCurrentIndex(a)}this.swiping=!1}},getAvaiableTab:function(t){for(var e=this.data,i=e.tabs,n=e.currentIndex,a=t>0?-1:1,r=a;n+r<i.length&&n+r>=0;r+=a){var s=n+r;if(s>=0&&s<i.length&&i[s]&&!i[s].disabled)return s}return-1}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/list/component/tabs/index.js'});require("pages/show/list/component/tabs/index.js");$gwx15_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_17 || [];
function gz$gwx15_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showNewComponent']],[[7],[3,'matchFeatureDone']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showNewComponent']]],[[7],[3,'matchFeatureDone']]])
Z(z[0])
Z([[7],[3,'categoryId']])
Z([3,'onClickTab'])
Z([1,false])
Z([[7],[3,'categories']])
Z([3,'categoryId'])
Z([[6],[[7],[3,'item']],[3,'categoryId']])
Z([[6],[[7],[3,'item']],[3,'categoryName']])
Z(z[1])
Z([[7],[3,'isShowCategoryNav']])
Z([3,'menu-wrap'])
Z(z[6])
Z(z[7])
Z([3,'onTapCategory'])
Z([3,'category scroll-view-item'])
Z([[7],[3,'item']])
Z([a,[3,'view-'],z[8]])
Z([[2,'==='],[[6],[[7],[3,'category']],[3,'categoryId']],[[6],[[7],[3,'item']],[3,'categoryId']]])
Z([[7],[3,'showSortPanel']])
Z([[2,'&&'],[[7],[3,'showSkeletonScreen']],[[7],[3,'showNewComponent']]])
Z([[7],[3,'showNewComponent']])
Z([a,[3,'category '],[[2,'?:'],[[7],[3,'showSkeletonScreen']],[1,'dis-none'],[1,'']]])
Z([[6],[[7],[3,'slotMap']],[1,'swiper']])
Z([[2,'>'],[[6],[[7],[3,'robPerfs']],[3,'length']],[1,0]])
Z([a,[3,'comp-wrapper bgColor paddingB8 '],[[2,'?:'],[[2,'&&'],[[7],[3,'robPerfs']],[[2,'==='],[[6],[[7],[3,'robPerfs']],[3,'length']],[1,1]]],[1,'paddingR8'],[1,'']]])
Z(z[25])
Z([3,'must-have-today-title'])
Z([[2,'&&'],[[7],[3,'titleInfo1']],[[2,'==='],[[6],[[7],[3,'titleInfo1']],[3,'titleType']],[1,2]]])
Z([[2,'&&'],[[7],[3,'titleInfo1']],[[2,'==='],[[6],[[7],[3,'titleInfo1']],[3,'titleType']],[1,1]]])
Z([[2,'==='],[[6],[[7],[3,'robPerfs']],[3,'length']],[1,1]])
Z(z[3])
Z([[6],[[7],[3,'category']],[3,'categoryName']])
Z([1,1])
Z([[7],[3,'robPerfs']])
Z([[2,'==='],[[6],[[7],[3,'robPerfs']],[3,'length']],[1,2]])
Z([1,2])
Z(z[35])
Z([[2,'>'],[[6],[[7],[3,'robPerfs']],[3,'length']],[1,2]])
Z([3,'swiperChange'])
Z([3,'swiper-container'])
Z([[7],[3,'currentIndex']])
Z([1,3])
Z([3,'16rpx'])
Z(z[44])
Z(z[35])
Z([3,'performanceId'])
Z([a,[3,'swiper-slide '],[[2,'?:'],[[2,'=='],[[7],[3,'currentIndex']],[[2,'-'],[[7],[3,'index']],[1,1]]],[1,'active'],[1,'quiet']],[3,' '],[[2,'?:'],[[2,'<'],[[7],[3,'index']],[[7],[3,'currentIndex']]],[1,'pre'],[1,'']],[3,' '],[[2,'?:'],[[2,'>'],[[7],[3,'index']],[[2,'+'],[[7],[3,'currentIndex']],[1,2]]],[1,'next'],[1,'']]])
Z([[2,'!'],[[7],[3,'item']]])
Z([3,'handleClicksSwiperItem'])
Z([3,'swiper-item-wrap scroll-view-stats'])
Z(z[17])
Z([[6],[[7],[3,'item']],[3,'performanceId']])
Z([[7],[3,'index']])
Z([3,'b_movie_drwh199q_mv'])
Z([[6],[[7],[3,'item']],[3,'val_lab']])
Z([3,'poster-wrapper'])
Z([[6],[[7],[3,'item']],[3,'hasScore']])
Z([[6],[[7],[3,'item']],[3,'barrages']])
Z([3,'tag-wrapper'])
Z([[6],[[7],[3,'item']],[3,'preSale']])
Z([3,'countDownEnd'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'item']],[3,'countTime']]]])
Z(z[53])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'countTime']],[1,'后开抢'],[1,'即将开抢']])
Z([3,'white'])
Z([[6],[[7],[3,'item']],[3,'countTime']])
Z([1,true])
Z([3,'buy-white'])
Z([3,'火热抢购中'])
Z(z[39])
Z(z[50])
Z([3,'active-swiper-tab-bottom-tag-wrap'])
Z([[6],[[6],[[7],[3,'robPerfs']],[[2,'+'],[[7],[3,'currentIndex']],[1,1]]],[3,'performanceId']])
Z(z[54])
Z([[2,'&&'],[[6],[[7],[3,'robPerfs']],[[2,'+'],[[7],[3,'currentIndex']],[1,1]]],[[6],[[6],[[7],[3,'robPerfs']],[[2,'+'],[[7],[3,'currentIndex']],[1,1]]],[3,'preSale']]])
Z(z[62])
Z([[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'robPerfs']],[[2,'+'],[[7],[3,'currentIndex']],[1,1]]],[3,'countTime']]]])
Z(z[74])
Z([3,'即将开抢'])
Z([[6],[[6],[[7],[3,'robPerfs']],[[2,'+'],[[7],[3,'currentIndex']],[1,1]]],[3,'countTime']])
Z([[6],[[7],[3,'slotMap']],[1,'banner']])
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]]])
Z([[7],[3,'bannerList']])
Z([3,'width-fix-banner-height-wrap'])
Z([3,'banner-dots'])
Z([3,'banner-img-wrapper'])
Z([3,'banner-modal'])
Z(z[68])
Z([[6],[[7],[3,'slotMap']],[1,'offers']])
Z([[7],[3,'hasPreferential']])
Z([3,'handleToMore'])
Z(z[3])
Z(z[33])
Z([[7],[3,'discountPerfs']])
Z([[7],[3,'earlyBirdPerfs']])
Z([[7],[3,'titleInfo3']])
Z([[6],[[7],[3,'slotMap']],[1,'goodReads']])
Z([[7],[3,'hasGoodRead']])
Z([[7],[3,'billObj']])
Z(z[3])
Z(z[33])
Z([[7],[3,'hotPerfs']])
Z([[7],[3,'hotSalePerfs']])
Z([[7],[3,'prisePerfs']])
Z([[7],[3,'titleInfo4']])
Z([[6],[[7],[3,'slotMap']],[1,'brandPavilion']])
Z([[7],[3,'hasBrand']])
Z([3,'margin-top: 30rpx'])
Z([[2,'&&'],[[7],[3,'titleInfo5']],[[2,'==='],[[6],[[7],[3,'titleInfo5']],[3,'titleType']],[1,2]]])
Z([[2,'&&'],[[7],[3,'titleInfo5']],[[2,'==='],[[6],[[7],[3,'titleInfo5']],[3,'titleType']],[1,1]]])
Z([3,'ListPage'])
Z(z[68])
Z([[7],[3,'brandList']])
Z([[6],[[7],[3,'slotMap']],[1,'artistBigShot']])
Z([[7],[3,'hasArts']])
Z([3,'comp-wrapper'])
Z([[2,'!'],[[7],[3,'isNewCategory']]])
Z([3,'floor-title-wrap titilePL3'])
Z([[2,'&&'],[[7],[3,'titleInfo6']],[[2,'==='],[[6],[[7],[3,'titleInfo6']],[3,'titleType']],[1,2]]])
Z([[2,'&&'],[[7],[3,'titleInfo6']],[[2,'==='],[[6],[[7],[3,'titleInfo6']],[3,'titleType']],[1,1]]])
Z(z[118])
Z([[7],[3,'artistInfo']])
Z(z[3])
Z(z[33])
Z(z[112])
Z([[7],[3,'artistList']])
Z([[7],[3,'isNewCategory']])
Z([3,'updateProjectStatus'])
Z(z[3])
Z(z[33])
Z(z[127])
Z([[6],[[7],[3,'slotMap']],[1,'mustSeeShows']])
Z([[2,'&&'],[[7],[3,'isNewCategory']],[[6],[[7],[3,'mustSeeShows']],[3,'length']]])
Z([3,'comp-wrapper bgColor'])
Z([3,'floor-title-wrap'])
Z([[2,'&&'],[[7],[3,'titleInfo7']],[[2,'==='],[[6],[[7],[3,'titleInfo7']],[3,'titleType']],[1,2]]])
Z([[2,'&&'],[[7],[3,'titleInfo7']],[[2,'==='],[[6],[[7],[3,'titleInfo7']],[3,'titleType']],[1,1]]])
Z([[7],[3,'mustSeeShows']])
Z([a,[3,'main-show-list-wrap scroll-view-stats '],[[2,'?:'],[[7],[3,'stickyHeader']],[1,'stickyHeader'],[1,'']]])
Z([3,'b_movie_wbb3bngw_mv'])
Z([[8],'category_id',[[7],[3,'categoryId']]])
Z([3,'show-list'])
Z([3,'handleClickOverlay'])
Z([[2,'?:'],[[2,'||'],[[7],[3,'showFilterSortPopup']],[[7],[3,'showCalendar']]],[1,'overlay-warp'],[1,'']])
Z([3,'overlay'])
Z([[2,'!'],[[7],[3,'isAllTab']]])
Z([[7],[3,'showFilterSortPopup']])
Z([[7],[3,'showCalendar']])
Z([3,'confirmDate'])
Z([[7],[3,'defaultDate']])
Z([[7],[3,'maxDate']])
Z([3,'range'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isAllTab']]],[[2,'!'],[[7],[3,'isNewCategory']]]])
Z([[2,'!'],[[7],[3,'emptyShow']]])
Z([3,'performance'])
Z([[7],[3,'showList']])
Z(z[47])
Z([3,'showItemClickStats'])
Z(z[54])
Z([[7],[3,'performance']])
Z(z[68])
Z([3,'b_movie_xvc11ik5_mv'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'recommendShowList']],[3,'length']]]])
Z(z[164])
Z([3,'recommendPerformance'])
Z([[7],[3,'recommendShowList']])
Z(z[47])
Z(z[159])
Z(z[54])
Z([[7],[3,'recommendPerformance']])
Z(z[68])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
Z([[2,'&&'],[[2,'>='],[[2,'+'],[[6],[[7],[3,'showList']],[3,'length']],[[6],[[7],[3,'recommendShowList']],[3,'length']]],[1,5]],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]]])
Z([3,'body-main-list-wrap'])
Z(z[83])
Z(z[84])
Z([[7],[3,'topBannerClickDot']])
Z([[7],[3,'topBannerViewDot']])
Z([[2,'||'],[[6],[[7],[3,'positionMap']],[[7],[3,'categoryId']]],[1,0]])
Z([[2,'!'],[[7],[3,'emptyList']]])
Z(z[156])
Z([[7],[3,'performances']])
Z(z[47])
Z(z[159])
Z(z[54])
Z(z[161])
Z(z[68])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'performances']],[3,'length']]],[[2,'!'],[[2,'!'],[[6],[[7],[3,'recommendPerformances']],[3,'length']]]]])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'recommendPerformances']],[3,'length']]]])
Z(z[166])
Z([[7],[3,'recommendPerformances']])
Z(z[47])
Z(z[159])
Z(z[54])
Z(z[171])
Z(z[68])
Z([[2,'&&'],[[7],[3,'fetchIndex']],[[7],[3,'fetchMore']]])
Z([[2,'&&'],[[2,'>='],[[2,'+'],[[6],[[7],[3,'performances']],[3,'length']],[[6],[[7],[3,'recommendPerformances']],[3,'length']]],[1,5]],[[2,'!'],[[7],[3,'fetchMore']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_17=true;
var x=['./pages/show/list/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_17_1()
var hAG=e_[x[0]].j
var oBG=_v()
_(r,oBG)
if(_oz(z,0,e,s,gg)){oBG.wxVkey=1
}
var cCG=_v()
_(r,cCG)
if(_oz(z,1,e,s,gg)){cCG.wxVkey=1
}
var oDG=_v()
_(r,oDG)
if(_oz(z,2,e,s,gg)){oDG.wxVkey=1
var eHG=_mz(z,'van-tabs',['active',3,'bind:change',1,'ellipsis',2],[],e,s,gg)
var bIG=_v()
_(eHG,bIG)
var oJG=function(oLG,xKG,fMG,gg){
var hOG=_mz(z,'van-tab',['name',8,'title',1],[],oLG,xKG,gg)
_(fMG,hOG)
return fMG
}
bIG.wxXCkey=4
_2z(z,6,oJG,e,s,gg,bIG,'item','index','categoryId')
_(oDG,eHG)
}
var lEG=_v()
_(r,lEG)
if(_oz(z,10,e,s,gg)){lEG.wxVkey=1
var oPG=_v()
_(lEG,oPG)
if(_oz(z,11,e,s,gg)){oPG.wxVkey=1
var cQG=_n('view')
_rz(z,cQG,'class',12,e,s,gg)
var lSG=_v()
_(cQG,lSG)
var aTG=function(eVG,tUG,bWG,gg){
var xYG=_mz(z,'view',['bindtap',15,'class',1,'data-category',2,'id',3],[],eVG,tUG,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,19,eVG,tUG,gg)){oZG.wxVkey=1
}
oZG.wxXCkey=1
_(bWG,xYG)
return bWG
}
lSG.wxXCkey=2
_2z(z,13,aTG,e,s,gg,lSG,'item','index','categoryId')
var oRG=_v()
_(cQG,oRG)
if(_oz(z,20,e,s,gg)){oRG.wxVkey=1
}
oRG.wxXCkey=1
_(oPG,cQG)
}
oPG.wxXCkey=1
}
var aFG=_v()
_(r,aFG)
if(_oz(z,21,e,s,gg)){aFG.wxVkey=1
}
var tGG=_v()
_(r,tGG)
if(_oz(z,22,e,s,gg)){tGG.wxVkey=1
var f1G=_n('view')
_rz(z,f1G,'class',23,e,s,gg)
var h3G=_n('component-position')
var o4G=_n('view')
_rz(z,o4G,'slot',24,e,s,gg)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,25,e,s,gg)){c5G.wxVkey=1
var o6G=_n('view')
_rz(z,o6G,'class',26,e,s,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,27,e,s,gg)){l7G.wxVkey=1
var oBH=_n('view')
_rz(z,oBH,'class',28,e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,29,e,s,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,30,e,s,gg)){oDH.wxVkey=1
}
xCH.wxXCkey=1
oDH.wxXCkey=1
_(l7G,oBH)
}
var a8G=_v()
_(o6G,a8G)
if(_oz(z,31,e,s,gg)){a8G.wxVkey=1
var fEH=_mz(z,'card-project',['categoryId',32,'categoryName',1,'grid',2,'robPerfs',3],[],e,s,gg)
_(a8G,fEH)
}
var t9G=_v()
_(o6G,t9G)
if(_oz(z,36,e,s,gg)){t9G.wxVkey=1
var cFH=_mz(z,'card-project',['grid',37,'robPerfs',1],[],e,s,gg)
_(t9G,cFH)
}
var e0G=_v()
_(o6G,e0G)
if(_oz(z,39,e,s,gg)){e0G.wxVkey=1
var hGH=_mz(z,'swiper',['bindchange',40,'class',1,'current',2,'displayMultipleItems',3,'nextMargin',4,'previousMargin',5],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
var cIH=function(lKH,oJH,aLH,gg){
var eNH=_n('swiper-item')
_rz(z,eNH,'class',48,lKH,oJH,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,49,lKH,oJH,gg)){bOH.wxVkey=1
}
else{bOH.wxVkey=2
var oPH=_mz(z,'view',['catchtap',50,'class',1,'data-detail',2,'data-id',3,'data-item_index',4,'data-view_bid',5,'data-view_lab',6],[],lKH,oJH,gg)
var xQH=_n('view')
_rz(z,xQH,'class',57,lKH,oJH,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,58,lKH,oJH,gg)){oRH.wxVkey=1
}
var fSH=_v()
_(xQH,fSH)
if(_oz(z,59,lKH,oJH,gg)){fSH.wxVkey=1
}
oRH.wxXCkey=1
fSH.wxXCkey=1
_(oPH,xQH)
var cTH=_n('view')
_rz(z,cTH,'class',60,lKH,oJH,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,61,lKH,oJH,gg)){hUH.wxVkey=1
var oVH=_mz(z,'count-time',['bind:countDownEnd',62,'isHasCountTime',1,'performanceId',2,'prefixTxt',3,'styleType',4,'time',5],[],lKH,oJH,gg)
_(hUH,oVH)
}
else{hUH.wxVkey=2
var cWH=_mz(z,'tag-item',['hideIcon',68,'iconType',1,'mainText',2],[],lKH,oJH,gg)
_(hUH,cWH)
}
hUH.wxXCkey=1
hUH.wxXCkey=3
hUH.wxXCkey=3
_(oPH,cTH)
_(bOH,oPH)
}
bOH.wxXCkey=1
bOH.wxXCkey=3
_(aLH,eNH)
return aLH
}
oHH.wxXCkey=4
_2z(z,46,cIH,e,s,gg,oHH,'item','index','performanceId')
_(e0G,hGH)
}
var bAH=_v()
_(o6G,bAH)
if(_oz(z,71,e,s,gg)){bAH.wxVkey=1
var oXH=_mz(z,'view',['catchtap',72,'class',1,'data-id',2,'data-item_index',3],[],e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,76,e,s,gg)){lYH.wxVkey=1
var aZH=_mz(z,'count-down-time',['bind:countDownEnd',77,'isHasCountTime',1,'performanceId',2,'prefixTxt',3,'time',4],[],e,s,gg)
_(lYH,aZH)
}
else{lYH.wxVkey=2
}
lYH.wxXCkey=1
lYH.wxXCkey=3
_(bAH,oXH)
}
l7G.wxXCkey=1
a8G.wxXCkey=1
a8G.wxXCkey=3
t9G.wxXCkey=1
t9G.wxXCkey=3
e0G.wxXCkey=1
e0G.wxXCkey=3
bAH.wxXCkey=1
bAH.wxXCkey=3
_(c5G,o6G)
}
c5G.wxXCkey=1
c5G.wxXCkey=3
_(h3G,o4G)
var t1H=_n('view')
_rz(z,t1H,'slot',82,e,s,gg)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,83,e,s,gg)){e2H.wxVkey=1
var b3H=_mz(z,'banner',['bannerList',84,'customBanner',1,'customDots',2,'customImgWrapper',3,'customModal',4,'widthFix',5],[],e,s,gg)
_(e2H,b3H)
}
e2H.wxXCkey=1
e2H.wxXCkey=3
_(h3G,t1H)
var o4H=_n('view')
_rz(z,o4H,'slot',90,e,s,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,91,e,s,gg)){x5H.wxVkey=1
var o6H=_mz(z,'preferential-floor',['bind:toMore',92,'categoryId',1,'categoryName',2,'discountPerfs',3,'earlyBirdPerfs',4,'titleInfo',5],[],e,s,gg)
_(x5H,o6H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
_(h3G,o4H)
var f7H=_n('view')
_rz(z,f7H,'slot',98,e,s,gg)
var c8H=_v()
_(f7H,c8H)
if(_oz(z,99,e,s,gg)){c8H.wxVkey=1
var h9H=_mz(z,'good-reads',['billObj',100,'categoryId',1,'categoryName',2,'hotPerfs',3,'hotSalePerfs',4,'prisePerfs',5,'titleInfo',6],[],e,s,gg)
_(c8H,h9H)
}
c8H.wxXCkey=1
c8H.wxXCkey=3
_(h3G,f7H)
var o0H=_n('view')
_rz(z,o0H,'slot',107,e,s,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,108,e,s,gg)){cAI.wxVkey=1
var oBI=_n('view')
_rz(z,oBI,'style',109,e,s,gg)
var lCI=_n('view')
var aDI=_v()
_(lCI,aDI)
if(_oz(z,110,e,s,gg)){aDI.wxVkey=1
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,111,e,s,gg)){tEI.wxVkey=1
}
aDI.wxXCkey=1
tEI.wxXCkey=1
_(oBI,lCI)
var eFI=_mz(z,'brand',['from',112,'isCategoryPage',1,'list',2],[],e,s,gg)
_(oBI,eFI)
_(cAI,oBI)
}
cAI.wxXCkey=1
cAI.wxXCkey=3
_(h3G,o0H)
var bGI=_n('view')
_rz(z,bGI,'slot',115,e,s,gg)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,116,e,s,gg)){oHI.wxVkey=1
var xII=_n('view')
_rz(z,xII,'class',117,e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,118,e,s,gg)){oJI.wxVkey=1
var hMI=_n('view')
_rz(z,hMI,'class',119,e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,120,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(hMI,cOI)
if(_oz(z,121,e,s,gg)){cOI.wxVkey=1
}
oNI.wxXCkey=1
cOI.wxXCkey=1
_(oJI,hMI)
}
var fKI=_v()
_(xII,fKI)
if(_oz(z,122,e,s,gg)){fKI.wxVkey=1
var oPI=_mz(z,'artist-list',['artistInfo',123,'categoryId',1,'categoryName',2,'from',3,'list',4],[],e,s,gg)
_(fKI,oPI)
}
var cLI=_v()
_(xII,cLI)
if(_oz(z,128,e,s,gg)){cLI.wxVkey=1
var lQI=_mz(z,'artist-list-v2',['bind:onCountDownFinish',129,'categoryId',1,'categoryName',2,'list',3],[],e,s,gg)
_(cLI,lQI)
}
oJI.wxXCkey=1
fKI.wxXCkey=1
fKI.wxXCkey=3
cLI.wxXCkey=1
cLI.wxXCkey=3
_(oHI,xII)
}
oHI.wxXCkey=1
oHI.wxXCkey=3
_(h3G,bGI)
var aRI=_n('view')
_rz(z,aRI,'slot',133,e,s,gg)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,134,e,s,gg)){tSI.wxVkey=1
var eTI=_n('view')
_rz(z,eTI,'class',135,e,s,gg)
var bUI=_n('view')
_rz(z,bUI,'class',136,e,s,gg)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,137,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,138,e,s,gg)){xWI.wxVkey=1
}
oVI.wxXCkey=1
xWI.wxXCkey=1
_(eTI,bUI)
var oXI=_n('must-see-shows')
_rz(z,oXI,'list',139,e,s,gg)
_(eTI,oXI)
_(tSI,eTI)
}
tSI.wxXCkey=1
tSI.wxXCkey=3
_(h3G,aRI)
_(f1G,h3G)
var fYI=_mz(z,'view',['class',140,'data-view_bid',1,'data-view_lab',2,'id',3],[],e,s,gg)
var h1I=_mz(z,'view',['bindtap',144,'class',1,'id',2],[],e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,147,e,s,gg)){o2I.wxVkey=1
}
var c3I=_v()
_(h1I,c3I)
if(_oz(z,148,e,s,gg)){c3I.wxVkey=1
}
var o4I=_v()
_(h1I,o4I)
if(_oz(z,149,e,s,gg)){o4I.wxVkey=1
var l5I=_mz(z,'calendar',['bind:confirm',150,'defaultDate',1,'maxDate',2,'type',3],[],e,s,gg)
_(o4I,l5I)
}
o2I.wxXCkey=1
c3I.wxXCkey=1
o4I.wxXCkey=1
o4I.wxXCkey=3
_(fYI,h1I)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,154,e,s,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
_(f1G,fYI)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,155,e,s,gg)){c2G.wxVkey=1
var a6I=_n('scroll-view')
a6I.attr['scrollY']=true
var xAJ=_v()
_(a6I,xAJ)
var oBJ=function(cDJ,fCJ,hEJ,gg){
var cGJ=_mz(z,'show-item',['bind:showItemClick',159,'index',1,'show',2,'showTopInfo',3,'viewBid',4],[],cDJ,fCJ,gg)
_(hEJ,cGJ)
return hEJ
}
xAJ.wxXCkey=4
_2z(z,157,oBJ,e,s,gg,xAJ,'performance','index','performanceId')
var t7I=_v()
_(a6I,t7I)
if(_oz(z,164,e,s,gg)){t7I.wxVkey=1
}
var e8I=_v()
_(a6I,e8I)
if(_oz(z,165,e,s,gg)){e8I.wxVkey=1
}
var oHJ=_v()
_(a6I,oHJ)
var lIJ=function(tKJ,aJJ,eLJ,gg){
var oNJ=_mz(z,'show-item',['bind:showItemClick',169,'index',1,'show',2,'showTopInfo',3],[],tKJ,aJJ,gg)
_(eLJ,oNJ)
return eLJ
}
oHJ.wxXCkey=4
_2z(z,167,lIJ,e,s,gg,oHJ,'recommendPerformance','index','performanceId')
var b9I=_v()
_(a6I,b9I)
if(_oz(z,173,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(a6I,o0I)
if(_oz(z,174,e,s,gg)){o0I.wxVkey=1
}
t7I.wxXCkey=1
e8I.wxXCkey=1
b9I.wxXCkey=1
o0I.wxXCkey=1
_(c2G,a6I)
}
else{c2G.wxVkey=2
}
c2G.wxXCkey=1
c2G.wxXCkey=3
_(tGG,f1G)
}
else{tGG.wxVkey=2
var xOJ=_n('view')
_rz(z,xOJ,'class',175,e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,176,e,s,gg)){oPJ.wxVkey=1
var cRJ=_mz(z,'banner',['bannerList',177,'bid',1,'cid',2,'positionId',3],[],e,s,gg)
_(oPJ,cRJ)
}
var fQJ=_v()
_(xOJ,fQJ)
if(_oz(z,181,e,s,gg)){fQJ.wxVkey=1
var hSJ=_n('scroll-view')
hSJ.attr['scrollY']=true
var aXJ=_v()
_(hSJ,aXJ)
var tYJ=function(b1J,eZJ,o2J,gg){
var o4J=_mz(z,'show-item',['bind:showItemClick',185,'index',1,'show',2,'showTopInfo',3],[],b1J,eZJ,gg)
_(o2J,o4J)
return o2J
}
aXJ.wxXCkey=4
_2z(z,183,tYJ,e,s,gg,aXJ,'performance','index','performanceId')
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,189,e,s,gg)){oTJ.wxVkey=1
}
var cUJ=_v()
_(hSJ,cUJ)
if(_oz(z,190,e,s,gg)){cUJ.wxVkey=1
}
var f5J=_v()
_(hSJ,f5J)
var c6J=function(o8J,h7J,c9J,gg){
var lAK=_mz(z,'show-item',['bind:showItemClick',194,'index',1,'show',2,'showTopInfo',3],[],o8J,h7J,gg)
_(c9J,lAK)
return c9J
}
f5J.wxXCkey=4
_2z(z,192,c6J,e,s,gg,f5J,'recommendPerformance','index','performanceId')
var oVJ=_v()
_(hSJ,oVJ)
if(_oz(z,198,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_v()
_(hSJ,lWJ)
if(_oz(z,199,e,s,gg)){lWJ.wxVkey=1
}
oTJ.wxXCkey=1
cUJ.wxXCkey=1
oVJ.wxXCkey=1
lWJ.wxXCkey=1
_(fQJ,hSJ)
}
else{fQJ.wxVkey=2
}
oPJ.wxXCkey=1
oPJ.wxXCkey=3
fQJ.wxXCkey=1
fQJ.wxXCkey=3
_(tGG,xOJ)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oBG.wxXCkey=1
cCG.wxXCkey=1
oDG.wxXCkey=1
oDG.wxXCkey=3
lEG.wxXCkey=1
aFG.wxXCkey=1
tGG.wxXCkey=1
tGG.wxXCkey=3
tGG.wxXCkey=3
hAG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/list/index.wxml'] = [$gwx15_XC_17, './pages/show/list/index.wxml'];else __wxAppCode__['pages/show/list/index.wxml'] = $gwx15_XC_17( './pages/show/list/index.wxml' );
	;__wxRoute = "pages/show/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/list/index.js";define("pages/show/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}function a(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}function i(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function i(o,n){try{var r=e[o](n),s=r.value}catch(t){return void a(t)}if(!r.done)return Promise.resolve(s).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(s)}("next")}))}}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},n=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var a=[],i=!0,o=!1,n=void 0;try{for(var r,s=t[Symbol.iterator]();!(i=(r=s.next()).done)&&(a.push(r.value),!e||a.length!==e);i=!0);}catch(t){o=!0,n=t}finally{try{!i&&s.return&&s.return()}finally{if(o)throw n}}return a}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},s=t(require("../../../scripts/show/user")),c=t(require("../../../scripts/show/activity")),d=require("../../../scripts/show/activityTag"),l=t(require("../../../models/location")),h=require("./enums"),u=require("../../../config/show/showConfig"),f=require("./util"),g=require("../../../scripts/show/utils"),m=new Date((new Date).getFullYear(),(new Date).getMonth()+12,0).getTime(),y=getApp(),p=/ios/i.test(wx.getSystemInfoSync().system),v="prod"===y.getApiEnv(),b=[{id:2,title:"全部时间"},{id:0,title:"七日精选"},{id:1,title:"月度看点"}],w=[{id:15,title:"智能排序",activeImgUrl:"https://obj.pipi.cn/festatic/common/image/b082d00e1f257395744d8fe981c677d0.png",imgUrl:"https://obj.pipi.cn/festatic/common/image/fe229baa803c310bb523421c459a00a3.png"},{id:4,title:"热销排序",activeImgUrl:"https://obj.pipi.cn/festatic/common/image/a275ac48499e01003f252eca9bccc4fd.png",imgUrl:"https://obj.pipi.cn/festatic/common/image/719a7dd69e147f4bf3c27a0a1833c9e3.png"},{id:3,title:"距离排序",activeImgUrl:"https://obj.pipi.cn/festatic/common/image/fa5307786079224752407c3989d9705f.png",imgUrl:"https://obj.pipi.cn/festatic/common/image/3b04133135f74be4076ed9f7938b2c38.png"}];y.MoviePage(r({val_cid:"c_6yPP8"},c.default,{data:{isInit:!0,isAllTab:!1,showSkeletonScreen:!0,city:{nm:""},hasGoodRead:!1,hasPreferential:!1,hasBrand:!1,hasArts:!1,billObj:{},artistInfo:{},artistList:[],discountPerfs:[],earlyBirdPerfs:[],prisePerfs:[],hotSalePerfs:[],hotPerfs:[],robPerfs:[],bannerList:[],showNewComponent:!1,matchFeatureDone:!1,positionId:0,positionMap:{1:1274,2:1281,3:1282,4:1279,5:1283,6:1285,7:1284,8:1286,9:1280,10:1278,14:1401,15:v?1417:1623,16:v?1418:1624,11:2026,13:2025,12:2024,17:2557},performances:[],recommendPerformances:[],showList:[],recommendShowList:[],emptyShow:!1,topBannerViewDot:"b_93din34b",topBannerClickDot:"b_dcq4bhuq",category:null,categoryId:null,sort:0,swiperOptions:{indicatorDots:!0,autoplay:!0,circular:!0,interval:5e3,duration:500},showSortPanel:!1,scrollTop:0,fetchKey:"performances",emptyList:!1,index:0,isShowCategoryNav:!1,filterNavList:[{id:0,title:"智能排序",src:"https://obj.pipi.cn/festatic/common/image/5065f6a0d0b4196632a7b4973ba26077.png",activeSrc:"https://obj.pipi.cn/festatic/common/image/f4ceb598cb9766cd53913dc28bd6fa9b.png"},{id:4,title:"销量最高",src:"https://obj.pipi.cn/festatic/common/image/0dbed4532471d1f8fc6df6f52dd43455.png",activeSrc:"https://obj.pipi.cn/festatic/common/image/547341ed0430018d511da24b4ed51534.png"},{id:3,title:"距离最近",src:"https://obj.pipi.cn/festatic/common/image/50a4e9ee6e4d2fc4516cbba1c5dd63a8.png",activeSrc:"https://obj.pipi.cn/festatic/common/image/68450791fe04f21956887f11894d87ba.png"}],filterTimeTypeList:b,activeFilterTimeType:b[0],filterSortList:w,activeFilterSort:w[0],maxDate:m,currentIndex:1,channelPageModuleList:[],slotMap:h.slotMap,defaultDate:[],showFilterSortPopup:!1,activeSortId:15,activeTimeTypeId:-1,showCalendar:!1,selectedDate:[],fastFilterTypeList:[],requestObj:{},requestEnd:!1,titleInfo1:null,titleInfo2:null,titleInfo3:null,titleInfo4:null,titleInfo5:null,titleInfo6:null,titleInfo7:null,showDateStr:"",isMaxPhone:!1,isNewCategory:!1,mustSeeShows:[]},onLoad:function(t){var e=this;try{var a=wx.getSystemInfoSync();"Max"===a.model.slice(-3)&&"iPhone"===a.model.slice(0,6)&&this.setData({isMaxPhone:!0})}catch(t){}this.setData({sort:0,performances:[],fetchIndex:0,fetchMore:!0,options:t,isNewCategory:[1,10].includes(Number(t.categoryId))});var o=t.ciFromWx,n=t.ciNmFromWx;o&&n&&l.default.changeCity({id:o,nm:decodeURIComponent(n)}),this.city=y.$location.city||y.$location.locationCity,this.user=(0,s.default)(y.$user)||{},this.options=t||{},this.options.city_id=this.city&&this.city.id||0,this.options.category=this.options.categoryId||"0",this.options.category_id=this.options.categoryId||"0",this.options.searchTypeFromWx=this.options.searchTypeFromWx||0,"0"===this.options.categoryId?this.setData({isAllTab:!0}):this.setData({isAllTab:!1}),this.initPageData(),l.default.on("cityChange",i(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setData({showSkeletonScreen:!0}),t.next=3,e.getLocation();case 3:e.onClickTab({detail:{name:e.data.categoryId||0}});case 4:case"end":return t.stop()}}),t,e)}))))},onPageScroll:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e,a){wx.createSelectorQuery().in(t).select("#van-sticky-wrap").boundingClientRect().exec((function(t){e(t[0])}))}));case 2:if(a=e.sent){e.next=5;break}return e.abrupt("return");case 5:a.top<=0?t.setData({stickyHeader:!0}):t.setData({stickyHeader:!1});case 7:case"end":return e.stop()}}),e,t)})))()},initPageData:function(){var t=this;return i(regeneratorRuntime.mark((function e(){return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getLocation();case 2:t.fetchNavigation();case 3:case"end":return e.stop()}}),e,t)})))()},getLocation:function(){var t=this;return i(regeneratorRuntime.mark((function e(){var a,i,o,n,r,s,c,d;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((a=y.models.location.get()||{}).city||a.locationCity){e.next=4;break}return e.next=4,y.models.location.fetch();case 4:if(i=t.data.city,o=y.$location,n=o.city,o.address,r=o.latitude,s=o.longitude,c=o.locationCity,(d=n||c||{}).lat=r,d.lng=s,!i||i.id!=d.id){e.next=11;break}return e.abrupt("return");case 11:t.setData({city:d});case 12:case"end":return e.stop()}}),e,t)})))()},swiperChange:function(t){var e=t.detail.current;this.onScrollView(),this.setData({currentIndex:e})},getParameterByName:function(t,e){try{t=t.replace(/[[]]/g,"\\$&");var a=new RegExp("[?&]"+t+"(=([^&#]*)|&|#|$)").exec(e);return a?a[2]?decodeURIComponent(a[2].replace(/\+/g," ")):"":null}catch(t){}},fetchNavigation:function(){var t=this,e=this.data.options;y.request().config("loading",1).get("https://wx.maoyan.com/maoyansh/myshow/ajax/performance/navigation").query({cityId:this.city&&this.city.id||0,sellChannel:7,token:this.user.token}).end().then((function(t){return t.body.data})).then((function(a){var i,o=a.filter((function(t){return t.categoryId==e.categoryId}))[0];if(t.options.category=o.categoryName||"",i=!(!a||e.labelId&&0!=e.labelId),t.setData({categories:a,category:o,categoryId:Number(o.categoryId),positionId:t.data.positionMap[o.categoryId]||0,isShowCategoryNav:i,isNewCategory:[1,10].includes(Number(o.categoryId))}),!i)return t.onLoadMore(),void t.setData({matchFeatureDone:!0});t.initPageRequest(!0)}))},onShow:function(){(0,d.refreshActivityTag)(d.activityTag.STATS_TAG,this.data.options&&this.data.options[d.activityTag.STATS_TAG]),this.setData({menu:""})},onLoadMore:function(){var t=this;if((void 0===this.data.fetchMore||this.data.fetchMore)&&!this.data.listLoading){this.setData({listLoading:!0});var e=this.data.fetchIndex+1,a=this.data,i=a.sort,o=a.category;1===e&&this.getBanner();var n=null;if(888==+this.data.categoryId)n=this.fetchGoodsList({pageNo:e,pageSize:20,sortType:i});else{var r="https://wx.maoyan.com/maoyansh/myshow/ajax/performances/"+o.categoryId+";p="+e+";s=20;st="+i+"?needRank=true";0!==this.data.options.labelId&&(r=r+"&labelId="+this.data.options.labelId),n=y.request().config("loading",1===e?1:0).get(r).query({cityId:this.city&&this.city.id||0,lat:this.city&&this.city.lat||0,lng:this.city&&this.city.lng||0,sellChannel:7,token:this.user.token}).end()}return n.then((function(e){return t.setData({listLoading:!1}),{list:e.body.data,hasMore:!!e.body.paging&&e.body.paging.hasMore}})).then((function(a){var i=a.list,n=a.hasMore;if(i&&i.length){var r={},s=t.data.fetchKey,c=[],d=[];1!==e||n?c=t.data[s].concat(i):i.forEach((function(t){1===t.isCurrentCity?c.push(t):d.push(t)})),t.data.fetchIndex++,r.fetchIndex=e,r[s]=c,r.fetchMore=n,r.emptyList=!1,r.recommendPerformances=d,t.setData(r)}else 1===e&&t.setData({emptyList:!0});t.listViewStats({categoryId:o.categoryId,categoryName:o.categoryName,sort:o.sort,page:e})}))}},onReachBottom:function(){var t=this.data,e=t.showNewComponent,a=t.paging;e?a&&a.hasMore&&this.getShowList(a.pageNo+1):this.onLoadMore()},onTapMenu:function(t){var e=t.target.dataset.kind;e&&this.data.menu!=e||(e=""),this.setData({menu:e})},onTapSort:function(t){this.setData({showSortPanel:!0}),this.setTag("movie",{c_6yPP8:{bid:"b_movie_j6tfvzaf_mc"}}),this.stats("b_movie_j6tfvzaf_mc",{})},handleClickMainShadow:function(){this.setData({showSortPanel:!1})},onTapSortItem:function(t){var e=t.currentTarget.dataset.sort;this.setData({sort:e,menu:"",showSortPanel:!1,scrollTop:0,performances:[],fetchIndex:0,fetchMore:!0}),this.onLoadMore();var a=this.data.filterNavList,i=a.findIndex((function(t){return t.id===e})),o=a[i];a.splice(i,1),a.unshift(o),this.setData({filterNavList:a}),this.setTag("movie",{c_6yPP8:{bid:"b_movie_rhdzurtz_mc",type:{0:0,4:1,3:2}[e]}}),this.stats("b_movie_rhdzurtz_mc",{type:{0:0,4:1,3:2}[e]})},onClickTab:function(t){var e;this.options.searchTypeFromWx&&(this.options.searchTypeFromWx=0),this.data.requestObj={};var i=t.detail.name,o=this.data.categories.find((function(t){return t.categoryId===i}));this.options.categoryId=i,this.options.category_id=i,this.options.category=o.categoryName,this.data.isInit||(this.setTag("movie",{c_6yPP8:{bid:"b_movie_gzc4c7n6_mc",category:o.categoryName,category_id:i}}),this.stats("b_movie_gzc4c7n6_mc",{category:o.categoryName,category_id:i,city_id:this.data.city?this.data.city.id:0}),this.stats("pageView",null,{category:o.categoryName,category_id:o.categoryId},"c_6yPP8")),this.setData({showSkeletonScreen:!0,isInit:!1});var n=[],r=[],s=[],c=[],d=[],l=[],h=[];this.hasFloors(n,r,s,c,d),this.hasArts(l),this.hasBrand(h),this.setData((a(e={isNewCategory:[1,10].includes(Number(i)),showSkeletonScreen:!0,category:o,categoryId:Number(i),menu:"",fastFilterTypeList:[],activityPreferential:!1,activityEarlyBirds:!1,showCalendar:!1,showDateStr:"",showFilterSortPopup:!1,activeFilterSort:w[0],activeSortId:15,selectedDate:[],currentIndex:1,discountPerfs:[],robPerfs:[]},"discountPerfs",n),a(e,"earlyBirdPerfs",r),a(e,"prisePerfs",s),a(e,"hotSalePerfs",c),a(e,"hotPerfs",d),a(e,"artistList",l),a(e,"brandList",h),a(e,"bannerList",[]),e)),0===i?(this.setData({isAllTab:!0}),this.getShowList(1)):(this.setData({isAllTab:!1}),this.floorsRequest())},onTapCategory:function(t){var e=t.currentTarget.dataset.category;this.options.categoryId=e.categoryId,this.options.category_id=e.categoryId,this.options.category=e.categoryName,this.setData({category:e,categoryId:Number(e.categoryId),positionId:this.data.positionMap[e.categoryId]||0,menu:"",scrollTop:0,performances:[],fetchIndex:0,fetchMore:!0,showSortPanel:!1,isNewCategory:[1,10].includes(Number(e.categoryId))}),this.onLoadMore(),this.stats("pageView",null,{category:e.categoryName,category_id:e.categoryId},"c_6yPP8")},onShareAppMessage:function(){return{title:"【猫眼演出】为你多渠道网罗各种精彩演出",desc:"不再错过你爱豆的任何一场演出，快来点击吧！",path:"/pages/show/list/index?categoryId="+this.data.category.categoryId}},fetchGoodsList:function(t){return y.request().config("loading",1===t.pageNo?1:0).post("https://wx.maoyan.com/maoyansh/myshow/ajax/derivation/list").query({lat:this.city&&this.city.lat||0,lng:this.city&&this.city.lng||0}).header({"content-type":"application/json"}).send(t).end().then((function(t){return 200===t.body.code&&(t.body.data=t.body.data.derivationGoodsList||[]),t}))},statsHandler:function(t,e){var a=this,i={listViewStats:function(t){a.stats("view","b_movie_fllb_view_mv",t)},showItemClickStats:function(t){a.setTag("movie",{c_6yPP8:r({bid:"b_movie_fllb_item_mc"},t)}),a.stats("b_movie_fllb_item_mc",t)}}[t];if(i)try{i(e)}catch(t){}},listViewStats:function(t){this.statsHandler("listViewStats",t)},showItemClickStats:function(t){var e=this.data,a=e.category,i=void 0===a?{}:a,o=e.categoryId,n=t.detail,r=n.performanceId,s=n.index;this.data.showNewComponent&&(this.setTag("movie",{c_6yPP8:{bid:"b_movie_xvc11ik5_mc",index:s,category:i.categoryName,category_id:o,performance_id:r}}),this.stats("b_movie_xvc11ik5_mc",{index:s,category_id:o,performance_id:r})),this.statsHandler("showItemClickStats",t.detail)},floorsRequest:function(){var t=this;if(this.fetchNeedShowModule(),this.getBrandList(),this.getBanner(),this.data.isNewCategory?this.getArtistV2List():this.getArtistList(),this.data.options.searchTypeFromWx){var e=[];if(2===Number(this.data.options.searchTypeFromWx)){var a=new Date,i=new Date;i.setDate(a.getDate()+6),e=[a,i]}setTimeout((function(){t.confirmDate({detail:e},!0)}))}else this.getShowList(1)},fetchMatchFeature:function(){var t=this,e=y.get("new_list_page");if("boolean"!=typeof e){var a=531,i=114;v&&(a=59,i=187);var o=y.$uuidV2;y.request().get("/maoyansh/myshow/ajax/matchFeature?olapeId="+a+"&layerId="+i+"&filterId="+o).query({}).end().then((function(t){return t.body})).then((function(e){var a=e.data,i=e.code;e.paging,t.initPageRequest(200===i&&a),200===i&&y.set("new_list_page",a,{expires:900})})).catch((function(){t.initPageRequest(!1)}))}else this.initPageRequest(e)},initPageRequest:function(t){this.setData({showNewComponent:t,matchFeatureDone:!0}),t?this.floorsRequest():this.onLoadMore();var e={page_type:t?1:0};this.stats("view","b_movie_0zb4hqhg_mv",{custom:e})},countRequest:function(t){var e=r({},this.data.requestObj,a({},t,!0)),i=3===Object.keys(e).length;this.setData({requestObj:e,requestEnd:i})},getArtistList:function(){var t=this,e=this.data.categoryId;return y.request().get("/maoyansh/myshow/ajax/channelPage/celebrity").query({sellChannel:7,token:this.user.token,categoryId:e}).header({"content-type":"application/json"}).end().then((function(t){return t.body})).then((function(e){var a=e.data,i=e.code;if(t.countRequest("art"),200===i){var o=(a=a||{}).basicList||[],n=a.firstPerf||{},r=o.filter((function(t){return!!t})).map((function(t,e){return t.mainImg=t.headUrl||"https://p0.meituan.net/scarlett/2b130486b1c209d988544b9a5cc454ff4719.png",t.jumpUrl=(0,u.getH5Domain)()+"/app/myshow/index.html#/artist?ipId="+t.id+"&pre_login",t.rightTopTitle=t.updateType>0?"NEW":"",t.mainTitle=t.celebrityName||"",t.leftBottomTitle=t.concern,t.tagSeed={c_6yPP8:{bid:"b_movie_eundh7k9_mc",celebrity_id:t.celebrityId,index:e}},t.dataSeed={bid:"b_movie_eundh7k9_mc",viewBid:"b_movie_eundh7k9_mv",custom:{celebrity_id:t.celebrityId,index:e}},t}));t.hasArts(r),t.setData({artistInfo:n,artistList:r})}})).catch((function(t){return[]}))},getArtistV2List:function(){var t=this,e=this.data,a=e.categoryId,i=e.category;y.request().get("/channelPage/celebrityFloor").query({sellChannel:7,token:this.user.token,categoryId:a,clientType:6,uuid:y.$uuidV2,os:p?1:2,cityId:this.data.city?this.data.city.id:0}).header({"content-type":"application/x-www-form-urlencoded"}).host("myIanvs").end().then((function(t){return t.body})).then((function(e){var o=e.data,n=e.success;if(t.countRequest("art"),n){var s=(o&&o.celebrityVoList||[]).filter((function(t){return!!t})).map((function(e,o){return e.mainImg=e.headUrl||"https://p0.meituan.net/scarlett/2b130486b1c209d988544b9a5cc454ff4719.png",e.jumpUrl=(0,u.getH5Domain)()+"/app/myshow/index.html#/artist?ipId="+e.ipId+"&pre_login",e.dataSeed={bid:"b_movie_eundh7k9_mc",viewBid:"b_movie_eundh7k9_mv",val_lab:{celebrity_id:e.celebrityId,index:o,needTag:!0}},e.tourInfoVo&&e.tourInfoVo.tourGroupProjectVoList&&e.tourInfoVo.tourGroupProjectVoList.length&&(e.tourInfoVo.tourGroupProjectVoList=e.tourInfoVo.tourGroupProjectVoList.map((function(e){var o=t.formatArtListInfo(e);return 1===e.saleStatus&&e.onSaleTime&&(e.hasCountDown=!0),r({},e,o,{dataSeed:{bid:"b_movie_34r244u4_mc",viewBid:"b_movie_34r244u4_mv",val_lab:{performance_id:e.performanceId,category_id:a,category:i.categoryName}}})}))),e}));t.hasArts(s),t.setData({artistList:s})}})).catch((function(e){try{e.message="品类频道页-查询新艺人大咖失败-"+e.name+":"+e.message}catch(t){}t.reportError(e)}))},formatArtListInfo:function(t){var e=t.stockOutRegister,a=t.unusualSaleStatus,i=t.saleStatus,o=t.onSaleTime,n=void 0,r="",s=void 0;return 1===i?(n="预约抢票",s=o?"":"即将开抢"):2===i||3===i?n="去抢票":4!==i&&5!==i||1!==e?4!==i&&5!==i||0!==e?2===a?(s="全部延期",r="disabled"):[3,5,6].includes(a)?(s="部分延期",r="disabled"):4===a?(s="部分取消",r="disabled"):1===a&&(s="全部取消",r="disabled"):(s="售罄",r="disabled"):(s="缺货登记",r="disabled-stockout"),{btnText:n,styleClass:r,saleText:s}},updateProjectStatus:function(t){try{if(t&&t.detail&&t.detail.includes("--")){var e=t.detail.split("--"),a=this.data.artistList;a[e[0]].tourInfoVo.tourGroupProjectVoList[e[1]].onSaleTime=null,a[e[0]].tourInfoVo.tourGroupProjectVoList[e[1]].btnText="去抢票",a[e[0]].tourInfoVo.tourGroupProjectVoList[e[1]].saleText="",a[e[0]].tourInfoVo.tourGroupProjectVoList[e[1]].styleClass="",a[e[0]].tourInfoVo.tourGroupProjectVoList[e[1]].hasCountDown=!1,this.setData({artistList:a})}}catch(t){}},getMustSeeShows:function(){var t=this,e=this.data.categoryId;y.request().get("/category/channel/mustSeeShows").query({sellChannel:7,token:this.user.token,categoryId:e,clientType:6,uuid:y.$uuidV2,os:p?1:2,cityId:this.data.city?this.data.city.id:0}).header({"content-type":"application/x-www-form-urlencoded"}).host("myIanvs").end().then((function(t){return t.body})).then((function(a){var i=a.data;if(a.success){var o=i||[];if(o.length>=5){var n=o.map((function(t,a){return t.celebrityVos&&t.celebrityVos.length&&t.celebrityVos.forEach((function(t){t.headUrl=y.img(t.headUrl,{w:40,h:40})})),r({},t,{posterUrl:t.posterUrl?y.img(t.posterUrl,{w:152,h:204}):y.img("https://obj.pipi.cn/festatic/common/image/f46ef89feb37e9f8ba256e5a8ef9eafe.png",{w:152,h:204}),dataSeed:{bid:"b_movie_qwgf22ru_mc",viewBid:"b_movie_qwgf22ru_mv",val_lab:{performance_id:t.projectId,index:a,category_id:e,needTag:!0}}})}));t.setData({mustSeeShows:n})}else t.setData({mustSeeShows:[]})}})).catch((function(e){try{e.message="品类频道页-查询必看演出失败-"+e.name+":"+e.message}catch(t){}t.reportError(e)}))},hasArts:function(t){var e=t.length>3;this.setData({hasArts:e})},hasBrand:function(t){var e=t.length>2;this.setData({hasBrand:e})},getBrandList:function(){var t=this,e=this.data,a=e.category,i=e.categoryId;return y.request().get("/maoyansh/myshow/ajax/channelPage/brand").query({sellChannel:7,token:this.user.token,uuid:y.$uuidV2,clientType:6,_needLatLng:!0,categoryId:i}).header({"content-type":"application/json"}).end().then((function(t){return t.body})).then((function(e){var o=e.data,n=e.code;if(t.countRequest("brand"),200!==n)return[];var r=["pink","yellow","blue"],s=(o=o||[]).filter((function(t){return!!t})).map((function(t,e){return t.showUrls=t.showUrls||[],t.showUrls.length<=3?t.showUrls=t.showUrls.concat([0,0,0].slice(0,3-t.showUrls.length)):t.showUrls=t.showUrls.slice(0,3),t.bgColor=e<3?r[e]:r[Math.floor(3*Math.random())],t.showUrls=t.showUrls.map((function(t){return t?y.img(t,{w:156,h:208}):t})),t.brandLogoUrl=t.brandLogoUrl?y.img(t.brandLogoUrl,{w:200,h:200}):t.brandLogoUrl,t.tagSeed={c_6yPP8:{bid:"b_movie_1wc949pa_mc",category:a.categoryName,category_id:i,brand_id:t.id,index:e}},t.dataSeed={bid:"b_movie_1wc949pa_mc",viewBid:"b_movie_1wc949pa_mv",viewLab:{category_id:i,brand_id:t.id,index:e}},t}));t.hasBrand(s),t.setData({brandList:s})})).catch((function(t){return[]}))},getBanner:function(){var t=this,e=this.data.positionMap[this.data.categoryId],a={sellChannel:7,token:this.user.token,uuid:y.$uuidV2,cityId:this.data.city?this.data.city.id:0,os:p?1:2,clientType:6,positionIds:e};return y.request().get("/maoyansh/myshow/ajax/position/detail").query(a).end().then((function(t){return t.body})).then((function(e){var a=e.data;if(200!==e.code)return[];a.forEach((function(e){var a=e.positionId;e.adVOList=t.formatPositionItem(e.adVOList),e.adVOList.forEach((function(t,e){var i=t.positonType,o=t.mainContent;t.positionId=a;var n="";"2"===i?n=o:"1"===i&&(n="/pages/show/detail/index?id="+o),t.jumpUrl=n,t.tagSeed={c_6yPP8:{bid:"b_movie_rdn5sm3u_mc",index:e}},t.dataSeed={bid:"b_movie_rdn5sm3u_mc",viewBid:"b_movie_rdn5sm3u_mv",val_lab:{index:e}}}))}));var i=((a||[])[0]||{}).adVOList||[];t.setData({bannerList:i})})).catch((function(e){t.setData({bannerList:[]})}))},formatPositionItem:function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).map((function(t,e){return(t.materialItems||t.materialVOList||[]).forEach((function(e){t[e.code||e.key]=e.value})),t}))},fetchNeedShowModule:function(){var t=this,e=this.data.categoryId;y.request().get("/maoyansh/myshow/ajax/channelPage/module?categoryId="+e).query({}).end().then((function(t){return t.body})).then((function(e){var a=e.data,i=e.code;if(e.paging,200===i){var o={};a.forEach((function(t,e){var a=t.moduleId;o[h.idMapName[a]]="position-"+(e+1)}));var n=a.find((function(t){return 1===t.moduleId}))||null,r=a.find((function(t){return 2===t.moduleId}))||null,s=a.find((function(t){return 3===t.moduleId}))||null,c=a.find((function(t){return 4===t.moduleId}))||null,d=a.find((function(t){return 5===t.moduleId}))||null,l=a.find((function(t){return 6===t.moduleId}))||null,u=a.find((function(t){return 7===t.moduleId}))||null;t.setData({channelPageModuleList:a,slotMap:o,titleInfo1:n,titleInfo2:r,titleInfo3:s,titleInfo4:c,titleInfo5:d,titleInfo6:l,titleInfo7:u}),t.data.isNewCategory&&o.mustSeeShows&&t.getMustSeeShows(),t.fetchFloorPerfs()}})).catch((function(t){}))},hasFloors:function(t,e,a,i,o){var n=a&&a.length>4||i&&i.length>4||o&&o.length>4,r=t&&t.length>4||e&&e.length>4;this.setData({hasGoodRead:n,hasPreferential:r})},fetchFloorPerfs:function(){var t=this,a=this.data.categoryId;y.request().get("/maoyansh/myshow/ajax/channelPage/floorPerfs?categoryId="+a).query({}).end().then((function(t){return t.body})).then(function(){var o=i(regeneratorRuntime.mark((function o(s){var c,d,l,h,u,g,m,p,v,b,w,_,I,S,D,T=s.data,P=s.code;return s.paging,regeneratorRuntime.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:t.countRequest("floor"),200===P&&(c=T.robPerfs,d=T.discountPerfs,l=T.earlyBirdPerfs,h=T.prisePerfs,u=T.hotSalePerfs,g=T.hotPerfs,m=d||[],p=l||[],v=h&&h.performanceVOList||[],b=u&&u.performanceVOList||[],w=g&&g.performanceVOList||[],t.hasFloors(m,p,v,b,w),_={1:h&&h.billBoardCategoryId,2:u&&u.billBoardCategoryId,3:g&&g.billBoardCategoryId},Array.isArray(c)||(c=[]),(I=c.map((function(e,i){var o=r({},e);if(o.val_lab={category_id:a,index:i,performance_id:o.performanceId},o.hasScore=o.score&&"0.0"!==o.score&&"0"!==o.score,o._posterUrl=o.posterUrl,o.countTime=t.countTime(o),o.preSale=1===e.ticketStatus,t.data.isMaxPhone?o._addClass=(0,f.getStringByteLength)(o.name)<=18?"need-show-1-line":"need-show-2-line":o._addClass=(0,f.getStringByteLength)(o.name)<=14?"need-show-1-line":"need-show-2-line",o.posterUrl=y.img(o.posterUrl,260,348),Array.isArray(o.barrages)){var n=0;if(c.length<3){var s=!0,d=!1,l=void 0;try{for(var h,u=o.barrages[Symbol.iterator]();!(s=(h=u.next()).done);s=!0)n=10*h.value.length+25+n}catch(t){d=!0,l=t}finally{try{!s&&u.return&&u.return()}finally{if(d)throw l}}n+=88}else{var g=!0,m=!1,p=void 0;try{for(var v,b=o.barrages[Symbol.iterator]();!(g=(v=b.next()).done);g=!0)n=12*v.value.length+32+n}catch(t){m=!0,p=t}finally{try{!g&&b.return&&b.return()}finally{if(m)throw p}}n+=718/6}var w=(n=20*(o.barrages.length-1)+n)/50;o.animationDuration=w+"s"}return o}))).length>2?(S=I.splice(1,1),I.unshift(S[0]),I.unshift(null),I.push(null),t.setData({robPerfs:I})):I.length>0&&(D=[],I.forEach((function(a,o){wx.createSelectorQuery().select("#myCanvas"+o).fields({node:!0,size:!0}).exec(function(){var s=i(regeneratorRuntime.mark((function i(s){var c,d,l,h,u,g,m,y,p,v,b,w,_,S;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(s[0]){i.next=2;break}return i.abrupt("return");case 2:return c=s[0].node,d="",i.next=6,(0,f.getColor)(c,a._posterUrl,o);case 6:void 0===(l=i.sent)?d="#424242":(h=l.rgbComponents,u=f.RGBToHSB.apply(void 0,e(h)),g=n(u,3),m=g[0],y=g[1],p=g[2],y<5?d="#424242":(y<40&&(y=40),y>55&&(y=55),p<40&&(p=40),p>55&&(p=55),v=(0,f.HSBToRGB)(m,y,p),b=n(v,3),w=b[0],_=b[1],S=b[2],d="rgb("+w+","+_+","+S+")")),D[o]=r({},a,{mainColor:d}),D.filter(Boolean).length===I.length&&t.setData({robPerfs:D});case 10:case"end":return i.stop()}}),i,t)})));return function(t){return s.apply(this,arguments)}}())}))),t.setData({discountPerfs:m,earlyBirdPerfs:p,prisePerfs:v,hotSalePerfs:b,hotPerfs:w,billObj:_}),wx.nextTick((function(){t.setData({showSkeletonScreen:!1})})));case 2:case"end":return o.stop()}}),o,t)})));return function(t){return o.apply(this,arguments)}}()).catch((function(t){}))},handleClickOverlay:function(t){"overlay"===t.target.id&&this.setData({showCalendar:!1,showFilterSortPopup:!1})},handleClickFastFilterType:function(t){var e=this.data,a=e.category,i=e.categoryId,o=t.currentTarget.dataset.type;this.setTag("movie",{c_6yPP8:{bid:"b_movie_ok7hcvbh_mc",tab:o}}),this.stats("b_movie_ok7hcvbh_mc",{category:a.categoryName,category_id:i,tab:o});var n=this.data.fastFilterTypeList;n.includes(o)?this.setData({fastFilterTypeList:n.filter((function(t){return t!==o}))}):(n.push(o),this.setData({fastFilterTypeList:n})),this.setData({activityPreferential:this.data.fastFilterTypeList.includes(1),activityEarlyBirds:this.data.fastFilterTypeList.includes(2)}),this.getShowList(1)},handleClickFilterTime:function(){var t=this.data,e=t.category,a=t.categoryId;this.setTag("movie",{c_6yPP8:{bid:"b_movie_c8niiocn_mc"}}),this.stats("b_movie_c8niiocn_mc",{category:e.categoryName,category_id:a}),this.setData({showCalendar:!this.data.showCalendar,showFilterSortPopup:!1}),wx.pageScrollTo({selector:".main-show-list-wrap"})},handleClickSortFilter:function(){var t=this.data,e=t.category,a=t.categoryId;this.setTag("movie",{c_6yPP8:{bid:"b_movie_600sduny_mc"}}),this.stats("b_movie_600sduny_mc",{category:e.categoryName,category_id:a}),this.setData({showFilterSortPopup:!this.data.showFilterSortPopup,showCalendar:!1}),wx.pageScrollTo({selector:".main-show-list-wrap"})},handleClickFilterSort:function(t){var e=t.currentTarget.dataset.item;e.select=!0,this.setData({activeSortId:e.id,activeFilterSort:e,showFilterSortPopup:!1}),this.getShowList(1)},handleClickFilterTimeType:function(t){var e=t.currentTarget.dataset.item;this.setData({activeTimeTypeId:e.id,activeFilterTimeType:e}),this.triggerCalendar(e.id)},triggerCalendar:function(t){var e=this;this.setData({selectedDate:[]},(function(){e.setShowDate()})),0===t?this.selectWeek():1===t?this.selectMonth():2===t&&this.setData({defaultDate:[]})},selectWeek:function(){var t=new Date,e=new Date(t.getTime()+5184e5),a=[t.getTime(),e.getTime()];this.setData({defaultDate:a})},selectMonth:function(){var t=new Date,e=new Date(t.getTime()+25056e5),a=[t.getTime(),e.getTime()];this.setData({defaultDate:a})},resetDate:function(){var t=this;this.setData({selectedDate:[],defaultDate:[],activeTimeTypeId:-1},(function(){t.setShowDate()})),this.getShowList(1)},setShowDate:function(){var t=[],e=this.data.selectedDate[0]?this.data.selectedDate[0]:0,a=this.data.selectedDate[1]?this.data.selectedDate[1]:0;return e?e===a?void this.setData({showDateStr:[new Date(this.data.selectedDate[0]).getMonth()+1+"/"+new Date(this.data.selectedDate[0]).getDate()].join("-")}):(this.data.selectedDate.forEach((function(e){var a=new Date(e);a&&t.push(a.getMonth()+1+"/"+a.getDate())})),void this.setData({showDateStr:t.join("-")},(function(){}))):void this.setData({showDateStr:""})},confirmDate:function(t,e){var a=this,i=t.detail;if(this.setData({showCalendar:!1}),null!==i&&i.length){var o=n(i,2),r=o[0],s=o[1];r&&!s?this.setData({selectedDate:[r.getTime(),r.getTime()]},(function(){a.setShowDate()})):this.setData({selectedDate:[r.getTime(),s.getTime()]},(function(){a.setShowDate()})),this.setData({defaultDate:this.data.selectedDate,activeTimeTypeId:-1}),this.getShowList(1,"scroll-top")}else this.getShowList(1,e?"scroll-top":"")},getShowList:function(t,e){var a=this;if(888!=+this.data.categoryId){var i=0===(!(""+this.data.categoryId!="9999")?1:0)?this.data.categoryId:0,o={15:0,4:4,3:3}[this.data.activeSortId],n="/maoyansh/myshow/ajax/channelPage/wonderPerfs";this.data.isAllTab&&(n="/maoyansh/myshow/ajax/performances/"+i+";p="+t+";s=20;st="+o+"?needRank=true");var r=new Date(this.data.selectedDate[0]).getTime(),s=new Date(this.data.selectedDate[1]).getTime()+864e5-1,c={p:t||1,s:20,ct:i,st:this.data.activeSortId,sd:r,ed:s},d={sellChannel:7,token:this.user.token,cityId:this.data.city?this.data.city.id:0};Number.isNaN(r)&&delete c.sd,Number.isNaN(s)&&delete c.ed,1===this.data.fastFilterTypeList.length&&(c.qft=this.data.fastFilterTypeList[0]),2===this.data.fastFilterTypeList.length&&(c.qft=3);var l=y.$location||{},h=l.longitude,u=l.latitude;3===this.data.activeSortId&&h&&u&&(this.data.isNewCategory?(d.lng=h,d.lat=u):(c.lng=h,c.lat=u)),"scroll-top"===e&&this.loading(!0),this.data.isNewCategory?(c.s=30,15==c.st&&(c.st=2),y.request().post("/wonderful/performances").header({"content-type":"application/json"}).query(d).send(c).host("myIanvs").end().then((function(t){return t.body})).then((function(i){var o=i.success,n=i.data,r=i.paging;if(o){var s=1===t?[]:a.data.showList,c=1===t?[]:a.data.recommendShowList;n.forEach((function(t){1===t.isCurrentCity?s.push(t):c.push(t)})),a.setData({showList:s,recommendShowList:c,emptyShow:0===n.length,paging:r}),a.data.isAllTab&&wx.nextTick((function(){a.setData({showSkeletonScreen:!1})})),"scroll-top"===e&&(a.loading(!1),setTimeout((function(){wx.pageScrollTo({selector:".main-show-list-wrap"})}),300))}})).catch((function(t){"scroll-top"===e&&this.loading(!1);try{t.message="品类频道页-查询精彩演出失败-"+t.name+":"+t.message}catch(t){}this.reportError(t)}))):y.request().get(n).query(c).header({"content-type":"application/json"}).end().then((function(t){return t.body})).then((function(i){var o=i.code,n=i.data,r=i.paging;if(200===o){var s=1===t?[]:a.data.showList,c=1===t?[]:a.data.recommendShowList;n.forEach((function(t){1===t.isCurrentCity?s.push(t):c.push(t)})),a.setData({showList:s,recommendShowList:c,emptyShow:0===n.length,paging:r}),a.data.isAllTab&&wx.nextTick((function(){a.setData({showSkeletonScreen:!1})})),"scroll-top"===e&&(a.loading(!1),setTimeout((function(){wx.pageScrollTo({selector:".main-show-list-wrap"})}),300))}})).catch((function(t){"scroll-top"===e&&this.loading(!1);try{t.message="品类频道页-查询精彩演出失败-"+t.name+":"+t.message}catch(t){}this.reportError(t)}))}},handleClicksSwiperItem:function(t){var e=t.currentTarget.dataset||{},a=e.id,i=e.detail,o=void 0===i?{}:i,n=e.item_index,r=this.data,s=r.category,d=r.categoryId,l=o.jumpDetailUrl,h=void 0===l?"":l;if(a){this.setTag("movie",{c_6yPP8:{bid:"b_movie_drwh199q_mc",category:s.categoryName,category_id:d,index:n,performance_id:a}}),this.stats("b_movie_drwh199q_mc",{category_id:d,index:n,performance_id:a});var u=h?(0,g.transformShowDetailUrl)(h):"/pages/show/detail/index?id="+a;c.default.jumpPageOrWeb(u);var f=(this.data.list||[]).find((function(t){return t.performanceId===+a}))||{},m=f.dataSeed,y=f.tagSeed;y&&this.setTag("movie",y),m&&this.stats(m.bid,m.val_lab)}},countTime:function(t){if(!t)return 0;var e=t.saleRemindVO||{},a=(e.countdownTime,e.needCountDown),i=e.onSaleTime,o=new Date;o.setHours(0),o.setSeconds(0),o.setMinutes(0),o.setMilliseconds(0);var n=o.getTime()+864e5;return a&&Date.now()<i&&i<=n?i:0},countDownEnd:function(t){var a=t.detail.performanceId,i=this.data.robPerfs,o=i.findIndex((function(t){return t&&t.performanceId===a}));if(o>-1){var n=[].concat(e(i));n[o].preSale=0,this.setData({robPerfs:[].concat(e(n))})}},handleToMore:function(t){var e=t.detail;this.setData({fastFilterTypeList:[e],activityPreferential:[e].includes(1),activityEarlyBirds:[e].includes(2)}),this.getShowList(1),wx.pageScrollTo({selector:"#show-list"})},isEmptyObj:function(t){return t&&"object"===(void 0===t?"undefined":o(t))&&0===Object.keys(t).length},handleCityClick:function(){y.goto("/pages/citys/citys")},handleSearchClick:function(){this.setTag("movie",{c_6yPP8:{bid:"b_movie_twpdo6ou_mc"}}),this.stats("b_movie_twpdo6ou_mc"),y.goto("/pages/show/search/index")}}))}();
},{isPage:true,isComponent:true,currentFile:'pages/show/list/index.js'});require("pages/show/list/index.js");