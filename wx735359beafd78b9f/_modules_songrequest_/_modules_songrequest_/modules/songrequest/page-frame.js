var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['modules/songrequest/components/network/network.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/note/note.json'] = {"component":true,"usingComponents":{"network":"../network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/singerlist/singerlist.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/components/songlist/songlist.json'] = {"component":true,"usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/already/already.json'] = {"navigationStyle":"custom","usingComponents":{"searchbtn":"../../components/searchbtn/searchbtn","mp-cells":"/miniprogram_npm/weui-miniprogram/cells/cells","mp-cell":"/miniprogram_npm/weui-miniprogram/cell/cell","mp-slideview":"/miniprogram_npm/weui-miniprogram/slideview/slideview","mp-icon":"/miniprogram_npm/weui-miniprogram/icon/icon","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/auth/auth.json'] = {"navigationBarTitleText":"授权登录","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/index/index.json'] = {"navigationBarTitleText":"点歌台","navigationStyle":"custom","usingComponents":{"scrollbanner":"../../components/scrollbanner/scrollbanner","singerlist":"../../components/singerlist/singerlist","songlist":"../../components/songlist/songlist","note":"../../components/note/note","searchbtn":"../../components/searchbtn/searchbtn","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/morecity/morecity.json'] = {"navigationStyle":"custom","usingComponents":{"note":"../../components/note/note","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.json'] = {"navigationStyle":"custom","usingComponents":{"tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.json'] = {"navigationStyle":"custom","usingComponents":{"note":"../../components/note/note","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/search/search.json'] = {"navigationBarTitleText":"搜索","navigationStyle":"custom","usingComponents":{"scrollbanner":"../../components/scrollbanner/scrollbanner","songlist":"../../components/songlist/songlist","note":"../../components/note/note","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
		__wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.json'] = {"navigationStyle":"custom","usingComponents":{"songlist":"../../components/songlist/songlist","note":"../../components/note/note","network":"../../components/network/network","tms-arrow":"../../../../miniprogram_npm/@tmsfe/tms-ui/arrow/index","tms-car-control-card":"../../../../miniprogram_npm/@tmsfe/tms-ui/car-control/components/card/index","tms-dialog":"../../../../miniprogram_npm/@tmsfe/tms-ui/dialog/index","tms-loading":"../../../../miniprogram_npm/@tmsfe/tms-ui/loading/index","tms-navbar":"../../../../miniprogram_npm/@tmsfe/tms-ui/navbar/index","tms-overlay":"../../../../miniprogram_npm/@tmsfe/tms-ui/overlay/index","tms-plate-input":"../../../../miniprogram_npm/@tmsfe/tms-ui/plate-input/index","tms-popup":"../../../../miniprogram_npm/@tmsfe/tms-ui/popup/index","tms-service-pop":"../../../../miniprogram_npm/@tmsfe/tms-ui/service-pop/index","tms-user-profile":"/components/user-profile/index","userinfo-mask":"/components/userinfo-mask/index","protocol-modal":"/components/protocol-modal/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16 || [];
__WXML_GLOBAL__.ops_set.$gwx16=z;
__WXML_GLOBAL__.ops_init.$gwx16=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx16();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22dry/cars-drawer/cars-drawer\x22]{--system-color-normal:#4d4d4d;--dialog-cancel-color:#4d4d4d}\n[is\x3d\x22miniprogram_npm/@tmsfe/tms-ui/arrow/index\x22]{display:-webkit-inline-flex;display:inline-flex}\n[is\x3d\x22modules/aiquting/components/picksearch/picksearch\x22]{background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;padding-bottom:",[0,210],";position:absolute;width:100%}\n[is\x3d\x22modules/aiquting/components/picksongdetail/picksongdetail\x22]{background:#fff;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;padding-bottom:",[0,204],";position:absolute;width:100%}\n[is\x3d\x22modules/aiquting/copy-tms-ui/icon/index\x22]{display:-webkit-inline-flex;display:inline-flex}\n[is\x3d\x22modules/aiquting/copy-tms-ui/swipe-action/index\x22]{width:100%}\n[is\x3d\x22modules/marketing/copy-tms-ui/choose-address/index\x22]{height:100%}\n[is\x3d\x22modules/me/copy-tms-ui/choose-address/index\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./modules/songrequest/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/modules/songrequest/');$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'warp-network'])
Z([3,'network-box'])
Z([3,'network-img'])
Z([3,'../../images/networkcut.png'])
Z([3,'network-text'])
Z([3,'网络不佳，请检查网络'])
Z([[7],[3,'showBtn']])
Z([3,'handleRefresh'])
Z([3,'network-btn'])
Z([3,'点击刷新'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./modules/songrequest/components/network/network.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_n('image')
_rz(z,cF,'src',3,e,s,gg)
_(fE,cF)
_(xC,fE)
var hG=_n('view')
_rz(z,hG,'class',4,e,s,gg)
var oH=_oz(z,5,e,s,gg)
_(hG,oH)
_(xC,hG)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
var cI=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var oJ=_oz(z,9,e,s,gg)
_(cI,oJ)
_(oD,cI)
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/network/network.wxml'] = [$gwx16_XC_0, './modules/songrequest/components/network/network.wxml'];else __wxAppCode__['modules/songrequest/components/network/network.wxml'] = $gwx16_XC_0( './modules/songrequest/components/network/network.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/network/network.wxss'] = setCssToHead([".",[1],"warp-network{position:relative}\n.",[1],"warp-network,wx-image{height:100%;width:100%}\n.",[1],"network-box{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"network-img{font-size:0;height:",[0,400],";width:",[0,400],"}\n.",[1],"network-text{color:#aeaeae;font-size:",[0,28],";line-height:",[0,40],";text-align:center}\n.",[1],"network-btn{background-color:#ee0909;border-radius:",[0,40],";color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin:",[0,44]," auto 0;text-align:center;width:",[0,360],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/components/network/network.wxss:1:47)",{path:"./modules/songrequest/components/network/network.wxss"});
}$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'!'],[[7],[3,'showMiniBar']]])
Z([3,'routerToAlready'])
Z([3,'note-wrap'])
Z([3,'note-circle'])
Z([3,'note-pic'])
Z([3,'note-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/note.png'])
Z([[7],[3,'showNote']])
Z([3,'openControl'])
Z([a,[3,'mini-bar '],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'songs']],[3,'length']]],[1,'not-data']]])
Z([3,'song-img'])
Z([[6],[[7],[3,'nowSong']],[3,'albumImageUrl']])
Z(z[12])
Z([3,'not-song-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/not-song.png'])
Z([3,'disc-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/disc.png'])
Z([3,'song-title'])
Z([a,[[2,'||'],[[6],[[7],[3,'nowSong']],[3,'name']],[1,'暂无歌曲播放']]])
Z([3,'song-control'])
Z([3,'handlePlayTap'])
Z([3,'song-start'])
Z([a,[3,'https://static.img.tai.qq.com/mp/songrequest/song-'],[[2,'?:'],[[2,'<'],[[7],[3,'playStatus']],[1,2]],[1,'play'],[1,'pause']],[3,'.png?v\x3d2']])
Z(z[2])
Z([3,'song-list-img'])
Z([3,'img-song'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/song-list.png'])
Z([3,'song-num'])
Z([a,[[2,'||'],[[6],[[7],[3,'songs']],[3,'length']],[1,0]]])
Z([[7],[3,'showAwardList']])
Z([1,false])
Z([3,'drawer-container'])
Z([[7],[3,'network']])
Z([3,'drawer-header'])
Z([3,'already-num'])
Z([a,[3,'已点伴奏（'],[[6],[[7],[3,'songs']],[3,'length']],[3,'）']])
Z([a,[3,'already-shuff '],[[2,'&&'],[[2,'!'],[[7],[3,'showAlready']]],[1,'grey']]])
Z([3,'img-upset'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/upset.png'])
Z([3,'shuffList'])
Z([3,'img-letter'])
Z([3,'打乱顺序'])
Z([3,'drawer-songs'])
Z([[2,'==='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]])
Z([3,'now-song'])
Z([3,'now-song-left'])
Z([a,[3,' 正在播放: '],[[6],[[7],[3,'nowSong']],[3,'name']],[3,' ']])
Z([3,'now-song-right'])
Z([3,'right-item'])
Z([3,'line'])
Z(z[49])
Z(z[50])
Z(z[49])
Z(z[50])
Z(z[49])
Z(z[50])
Z([[2,'!'],[[7],[3,'showNoSong']]])
Z([3,'song-list'])
Z([1,true])
Z(z[31])
Z(z[59])
Z(z[31])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'singingStatus']],[1,1]])
Z([3,'song-item'])
Z([3,'item-left'])
Z([3,'item-img'])
Z([[6],[[7],[3,'item']],[3,'albumImageUrl']])
Z([3,'item-title'])
Z([3,'textname'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([3,'mv-btn'])
Z([3,'MV'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([3,'list-score'])
Z([3,'打分'])
Z([3,'list-singer'])
Z([a,[[6],[[7],[3,'item']],[3,'singerName']]])
Z([3,'item-right'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]],[[2,'>'],[[7],[3,'index']],[1,1]]])
Z([3,'toTop'])
Z([3,'already-totop'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/already-totop.png'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]],[[2,'>'],[[7],[3,'index']],[1,0]]])
Z(z[83])
Z(z[84])
Z(z[85])
Z(z[86])
Z(z[87])
Z([3,'deleteSongOforderedList'])
Z([3,'already-delete'])
Z(z[85])
Z(z[86])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/already-delete.png'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'songs']],[3,'length']]],[[7],[3,'showNoSong']]])
Z([3,'empty-wrap'])
Z([3,'empty-img'])
Z([3,'widthFix'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,'暂无点歌记录,快来点一首'])
Z([3,'backSongIndex'])
Z([3,'empty-button'])
Z([3,'开始点歌'])
Z([3,'network'])
Z([3,'closeAlready'])
Z([3,'drawer-close'])
Z([3,'关闭'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./modules/songrequest/components/note/note.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,1,e,s,gg)){tM.wxVkey=1
var eN=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',4,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',5,e,s,gg)
var xQ=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oP,xQ)
_(bO,oP)
_(eN,bO)
_(tM,eN)
}
else{tM.wxVkey=2
var oR=_v()
_(tM,oR)
if(_oz(z,8,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'view',['catchtap',9,'class',1],[],e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',11,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,12,e,s,gg)){hU.wxVkey=1
var oV=_n('image')
_rz(z,oV,'src',13,e,s,gg)
_(hU,oV)
}
else{hU.wxVkey=2
var cW=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(hU,cW)
}
hU.wxXCkey=1
_(fS,cT)
var oX=_n('view')
_rz(z,oX,'class',16,e,s,gg)
var lY=_n('image')
_rz(z,lY,'src',17,e,s,gg)
_(oX,lY)
_(fS,oX)
var aZ=_n('view')
_rz(z,aZ,'class',18,e,s,gg)
var t1=_oz(z,19,e,s,gg)
_(aZ,t1)
_(fS,aZ)
var e2=_n('view')
_rz(z,e2,'class',20,e,s,gg)
var b3=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var o4=_n('image')
_rz(z,o4,'src',23,e,s,gg)
_(b3,o4)
_(e2,b3)
var x5=_mz(z,'view',['catchtap',24,'class',1],[],e,s,gg)
var o6=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(x5,o6)
var f7=_n('view')
_rz(z,f7,'class',28,e,s,gg)
var c8=_oz(z,29,e,s,gg)
_(f7,c8)
_(x5,f7)
_(e2,x5)
_(fS,e2)
_(oR,fS)
}
oR.wxXCkey=1
}
tM.wxXCkey=1
}
var h9=_mz(z,'tms-popup',['show',30,'showCloseIcon',1],[],e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',32,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,33,e,s,gg)){cAB.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',34,e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',35,e,s,gg)
var aDB=_oz(z,36,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
var tEB=_n('view')
_rz(z,tEB,'class',37,e,s,gg)
var eFB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(tEB,eFB)
var bGB=_mz(z,'view',['catchtap',40,'class',1],[],e,s,gg)
var oHB=_oz(z,42,e,s,gg)
_(bGB,oHB)
_(tEB,bGB)
_(oBB,tEB)
_(cAB,oBB)
var xIB=_n('view')
_rz(z,xIB,'class',43,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,44,e,s,gg)){oJB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',45,e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',46,e,s,gg)
var cOB=_oz(z,47,e,s,gg)
_(oNB,cOB)
_(hMB,oNB)
var oPB=_n('view')
_rz(z,oPB,'class',48,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',49,e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',50,e,s,gg)
_(lQB,aRB)
_(oPB,lQB)
var tSB=_n('view')
_rz(z,tSB,'class',51,e,s,gg)
var eTB=_n('view')
_rz(z,eTB,'class',52,e,s,gg)
_(tSB,eTB)
_(oPB,tSB)
var bUB=_n('view')
_rz(z,bUB,'class',53,e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',54,e,s,gg)
_(bUB,oVB)
_(oPB,bUB)
var xWB=_n('view')
_rz(z,xWB,'class',55,e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',56,e,s,gg)
_(xWB,oXB)
_(oPB,xWB)
_(hMB,oPB)
_(oJB,hMB)
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,57,e,s,gg)){fKB.wxVkey=1
var fYB=_mz(z,'scroll-view',['class',58,'enhanced',1,'scrollX',2,'scrollY',3,'showScrollbar',4],[],e,s,gg)
var cZB=_v()
_(fYB,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=_v()
_(o4B,a6B)
if(_oz(z,65,c3B,o2B,gg)){a6B.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',66,c3B,o2B,gg)
var e8B=_n('view')
_rz(z,e8B,'class',67,c3B,o2B,gg)
var b9B=_n('view')
_rz(z,b9B,'class',68,c3B,o2B,gg)
var o0B=_n('image')
_rz(z,o0B,'src',69,c3B,o2B,gg)
_(b9B,o0B)
_(e8B,b9B)
var xAC=_n('view')
var oBC=_n('view')
_rz(z,oBC,'class',70,c3B,o2B,gg)
var hEC=_n('view')
_rz(z,hEC,'class',71,c3B,o2B,gg)
var oFC=_oz(z,72,c3B,o2B,gg)
_(hEC,oFC)
_(oBC,hEC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,73,c3B,o2B,gg)){fCC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',74,c3B,o2B,gg)
var oHC=_oz(z,75,c3B,o2B,gg)
_(cGC,oHC)
_(fCC,cGC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,76,c3B,o2B,gg)){cDC.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',77,c3B,o2B,gg)
var aJC=_oz(z,78,c3B,o2B,gg)
_(lIC,aJC)
_(cDC,lIC)
}
fCC.wxXCkey=1
cDC.wxXCkey=1
_(xAC,oBC)
var tKC=_n('view')
_rz(z,tKC,'class',79,c3B,o2B,gg)
var eLC=_oz(z,80,c3B,o2B,gg)
_(tKC,eLC)
_(xAC,tKC)
_(e8B,xAC)
_(t7B,e8B)
var bMC=_n('view')
_rz(z,bMC,'class',81,c3B,o2B,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,82,c3B,o2B,gg)){oNC.wxVkey=1
var xOC=_mz(z,'view',['catchtap',83,'class',1,'data-songId',2,'data-subId',3],[],c3B,o2B,gg)
var oPC=_n('image')
_rz(z,oPC,'src',87,c3B,o2B,gg)
_(xOC,oPC)
_(oNC,xOC)
}
else if(_oz(z,88,c3B,o2B,gg)){oNC.wxVkey=2
var fQC=_mz(z,'view',['catchtap',89,'class',1,'data-songId',2,'data-subId',3],[],c3B,o2B,gg)
var cRC=_n('image')
_rz(z,cRC,'src',93,c3B,o2B,gg)
_(fQC,cRC)
_(oNC,fQC)
}
var hSC=_mz(z,'view',['catchtap',94,'class',1,'data-songId',2,'data-subId',3],[],c3B,o2B,gg)
var oTC=_n('image')
_rz(z,oTC,'src',98,c3B,o2B,gg)
_(hSC,oTC)
_(bMC,hSC)
oNC.wxXCkey=1
_(t7B,bMC)
_(a6B,t7B)
}
a6B.wxXCkey=1
return o4B
}
cZB.wxXCkey=2
_2z(z,63,h1B,e,s,gg,cZB,'item','index','index')
_(fKB,fYB)
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,99,e,s,gg)){cLB.wxVkey=1
var cUC=_n('view')
_rz(z,cUC,'class',100,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',101,e,s,gg)
var lWC=_mz(z,'image',['mode',102,'src',1],[],e,s,gg)
_(oVC,lWC)
_(cUC,oVC)
var aXC=_n('view')
_rz(z,aXC,'class',104,e,s,gg)
var tYC=_oz(z,105,e,s,gg)
_(aXC,tYC)
_(cUC,aXC)
var eZC=_mz(z,'view',['catchtap',106,'class',1],[],e,s,gg)
var b1C=_oz(z,108,e,s,gg)
_(eZC,b1C)
_(cUC,eZC)
_(cLB,cUC)
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(cAB,xIB)
}
else{cAB.wxVkey=2
var o2C=_n('view')
_rz(z,o2C,'class',109,e,s,gg)
var x3C=_n('network')
_(o2C,x3C)
_(cAB,o2C)
}
var o4C=_mz(z,'view',['catchtap',110,'class',1],[],e,s,gg)
var f5C=_oz(z,112,e,s,gg)
_(o4C,f5C)
_(o0,o4C)
cAB.wxXCkey=1
cAB.wxXCkey=3
_(h9,o0)
_(r,h9)
aL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/note/note.wxml'] = [$gwx16_XC_1, './modules/songrequest/components/note/note.wxml'];else __wxAppCode__['modules/songrequest/components/note/note.wxml'] = $gwx16_XC_1( './modules/songrequest/components/note/note.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/note/note.wxss'] = setCssToHead([".",[1],"note-wrap{bottom:",[0,88],";position:fixed;right:",[0,40],";z-index:9}\nwx-image{height:100%;width:100%}\n.",[1],"note-circle{background-color:rgba(86,116,140,.7);border-radius:50%;box-shadow:0 2px 6px 0 rgba(0,0,0,.06);height:",[0,112],";position:relative;width:",[0,112],"}\n.",[1],"note-img{height:",[0,40],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,42],"}\n.",[1],"drawer-container{box-sizing:border-box;height:70vh;padding-top:",[0,104],";position:relative}\n.",[1],"network{height:calc(70vh - ",[0,140],")}\n.",[1],"drawer-header,.",[1],"network{left:0;position:absolute;top:0;width:100%}\n.",[1],"drawer-header{-webkit-align-items:center;align-items:center;background-color:#fff;border-bottom:",[0,2]," solid rgba(0,0,0,.04);border-radius:",[0,40]," ",[0,40]," 0 0;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,104],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,40],"}\n.",[1],"already-num{font-size:",[0,36],";font-weight:700;line-height:",[0,50],"}\n.",[1],"already-shuff{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start}\n.",[1],"already-shuff.",[1],"grey{opacity:.2}\n.",[1],"img-upset{height:",[0,36],";width:",[0,36],"}\n.",[1],"img-letter{color:#ee0909;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"drawer-songs{box-sizing:border-box;height:calc(70vh - ",[0,244],");padding:0 ",[0,40],";position:relative;width:100%}\n.",[1],"song-list{height:calc(70vh - ",[0,328],");width:100%}\n::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n.",[1],"now-song{box-sizing:border-box;display:-webkit-flex;display:flex;font-size:",[0,32],";height:",[0,84],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,44],";padding:",[0,20]," 0;width:100%}\n.",[1],"now-song-left{-webkit-flex-shrink:0;flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,600],"}\n.",[1],"now-song-right{display:-webkit-flex;display:flex;height:",[0,32],";-webkit-justify-content:flex-end;justify-content:flex-end;width:",[0,100],"}\n.",[1],"right-item{height:",[0,32],";margin:0 ",[0,2],";position:relative;width:",[0,5],"}\n.",[1],"right-item .",[1],"line{background:#ea4040;border-radius:",[0,2.5],";bottom:0;height:100%;left:0;position:absolute;transition:all .5s ease-in-out;width:100%}\n.",[1],"right-item:first-of-type .",[1],"line{-webkit-animation:changeHeight1 .5s linear infinite;animation:changeHeight1 .5s linear infinite}\n.",[1],"right-item:nth-of-type(2) .",[1],"line{-webkit-animation:changeHeight2 .5s linear infinite;animation:changeHeight2 .5s linear infinite}\n.",[1],"right-item:nth-of-type(3) .",[1],"line{-webkit-animation:changeHeight3 .5s linear infinite;animation:changeHeight3 .5s linear infinite}\n.",[1],"right-item:nth-of-type(4) .",[1],"line{-webkit-animation:changeHeight4 .5s linear infinite;animation:changeHeight4 .5s linear infinite}\n@-webkit-keyframes changeHeight1{0%{height:100%}\n25%{height:25%}\n75%{height:75%}\n100%{height:100%}\n}@keyframes changeHeight1{0%{height:100%}\n25%{height:25%}\n75%{height:75%}\n100%{height:100%}\n}@-webkit-keyframes changeHeight2{0%{height:25%}\n25%{height:75%}\n75%{height:100%}\n100%{height:75%}\n}@keyframes changeHeight2{0%{height:25%}\n25%{height:75%}\n75%{height:100%}\n100%{height:75%}\n}@-webkit-keyframes changeHeight3{0%{height:100%}\n25%{height:75%}\n75%{height:25%}\n100%{height:100%}\n}@keyframes changeHeight3{0%{height:100%}\n25%{height:75%}\n75%{height:25%}\n100%{height:100%}\n}@-webkit-keyframes changeHeight4{0%{height:75%}\n25%{height:25%}\n75%{height:100%}\n100%{height:25%}\n}@keyframes changeHeight4{0%{height:75%}\n25%{height:25%}\n75%{height:100%}\n100%{height:25%}\n}.",[1],"song-item{-webkit-align-items:center;align-items:center;box-sizing:border-box;height:",[0,144],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,28]," 0;width:100%}\n.",[1],"item-left,.",[1],"song-item{display:-webkit-flex;display:flex}\n.",[1],"item-left{-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:start;justify-content:start}\n.",[1],"item-img{font-size:0;height:",[0,88],";margin-right:",[0,20],";width:",[0,88],"}\n.",[1],"item-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,32],";-webkit-justify-content:start;justify-content:start;line-height:",[0,44],"}\n.",[1],"item-title .",[1],"textname{max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"already-delete,.",[1],"already-totop{height:",[0,40],";width:",[0,40],"}\n.",[1],"already-totop{margin-right:",[0,50],"}\n.",[1],"mv-btn{background-color:#fbcf9c;border-radius:",[0,8],";color:#774100;font-weight:700;width:",[0,40],"}\n.",[1],"list-score,.",[1],"mv-btn{font-size:",[0,20],";height:",[0,28],";line-height:",[0,28],";margin-left:",[0,8],";text-align:center}\n.",[1],"list-score{background-color:#bfbfbf;color:#fff;width:",[0,48],"}\n.",[1],"list-singer{color:#aeaeae;font-size:",[0,24],";line-height:",[0,34],";margin-top:",[0,4],";max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"item-right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start}\n.",[1],"empty-wrap{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"empty-img{height:",[0,402],";width:",[0,402],"}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,20],";text-align:center}\n.",[1],"empty-button{background-color:#ee0909;border-radius:",[0,40],";color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin:",[0,48]," auto 0;text-align:center;width:",[0,360],"}\n.",[1],"drawer-close{border-top:",[0,2]," solid rgba(0,0,0,.04);bottom:0;box-sizing:border-box;font-size:",[0,36],";height:",[0,140],";left:0;line-height:",[0,50],";padding-top:",[0,34],";position:absolute;text-align:center;width:100%}\n.",[1],"mini-bar{-webkit-align-items:center;align-items:center;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);background:rgba(86,116,140,.7);border-radius:0 ",[0,44]," ",[0,44]," 0;bottom:",[0,66],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:space-between;justify-content:space-between;left:50%;padding:0 ",[0,30]," 0 ",[0,140],";position:fixed;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,686],";z-index:9}\n.",[1],"mini-bar.",[1],"not-data{background:rgba(48,48,48,.7)}\n.",[1],"song-img{background:#6a6a6a;border-radius:",[0,6],";height:",[0,100],";left:0;overflow:hidden;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,100],";z-index:10}\n.",[1],"not-song-img,.",[1],"song-img{position:absolute;top:50%}\n.",[1],"not-song-img{height:",[0,56],";left:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,56],"}\n.",[1],"disc-img{height:",[0,88],";left:",[0,90],";position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,26],";z-index:9}\n.",[1],"song-title{color:#fff;height:",[0,40],";line-height:",[0,40],";max-width:",[0,280],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"song-control{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;width:",[0,170],"}\n.",[1],"song-start{height:",[0,56],";width:",[0,56],"}\n.",[1],"song-list-img{display:-webkit-flex;display:flex;height:",[0,42],";margin-top:",[0,-6],";width:",[0,80],"}\n.",[1],"img-song{height:",[0,50],";width:",[0,50],"}\n.",[1],"song-num{line-height:",[0,50],";margin-left:",[0,7],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/components/note/note.wxss:1:1376)",{path:"./modules/songrequest/components/note/note.wxss"});
}$gwx16_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
function gz$gwx16_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scroll'])
Z([3,'scroll-wrap'])
Z([3,'true'])
Z([[7],[3,'singers']])
Z([3,'index'])
Z([3,'searchSingerInfo'])
Z([3,'scroll-box demo-text-1'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'scroll-nav'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'scroll-name'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'name']],[3,' ']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_2=true;
var x=['./modules/songrequest/components/scrollbanner/scrollbanner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_2_1()
var h7C=_mz(z,'scroll-view',['bindscroll',0,'class',1,'scrollX',1],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
var c9C=function(lAD,o0C,aBD,gg){
var eDD=_mz(z,'view',['catchtap',5,'class',1,'data-singerid',2],[],lAD,o0C,gg)
var bED=_mz(z,'image',['class',8,'src',1],[],lAD,o0C,gg)
_(eDD,bED)
var oFD=_n('view')
_rz(z,oFD,'class',10,lAD,o0C,gg)
var xGD=_oz(z,11,lAD,o0C,gg)
_(oFD,xGD)
_(eDD,oFD)
_(aBD,eDD)
return aBD
}
o8C.wxXCkey=2
_2z(z,3,c9C,e,s,gg,o8C,'item','index','index')
_(r,h7C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.wxml'] = [$gwx16_XC_2, './modules/songrequest/components/scrollbanner/scrollbanner.wxml'];else __wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.wxml'] = $gwx16_XC_2( './modules/songrequest/components/scrollbanner/scrollbanner.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/scrollbanner/scrollbanner.wxss'] = setCssToHead(["::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"scroll-wrap{height:",[0,200],";white-space:nowrap;width:100%}\n.",[1],"scroll-box{display:inline-block}\n.",[1],"scroll-nav{border-radius:50%;height:",[0,120],";margin-left:",[0,40],";width:",[0,120],"}\n.",[1],"scroll-box:last-child{padding-right:",[0,20],"}\n.",[1],"scroll-name{font-family:PingFang SC;font-size:",[0,28],";font-style:normal;font-weight:400;line-height:",[0,40],";margin-left:",[0,40],";margin-top:",[0,30],";text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/components/scrollbanner/scrollbanner.wxss:1:1)",{path:"./modules/songrequest/components/scrollbanner/scrollbanner.wxss"});
}$gwx16_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_3 || [];
function gz$gwx16_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'navigateSearch'])
Z([3,'home-content'])
Z([3,'home-box'])
Z([3,'home-wrap'])
Z([3,'icon-search'])
Z([3,'icon'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/search.png'])
Z([3,'home-search'])
Z([3,'输入全拼或者字母缩写'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_3=true;
var x=['./modules/songrequest/components/searchbtn/searchbtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_3_1()
var fID=_mz(z,'view',['bind:touchstart',0,'catchtap',1,'class',1],[],e,s,gg)
var cJD=_n('view')
_rz(z,cJD,'class',3,e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'class',4,e,s,gg)
var oLD=_n('view')
_rz(z,oLD,'class',5,e,s,gg)
var cMD=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oLD,cMD)
_(hKD,oLD)
var oND=_n('view')
_rz(z,oND,'class',8,e,s,gg)
var lOD=_oz(z,9,e,s,gg)
_(oND,lOD)
_(hKD,oND)
_(cJD,hKD)
_(fID,cJD)
_(r,fID)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.wxml'] = [$gwx16_XC_3, './modules/songrequest/components/searchbtn/searchbtn.wxml'];else __wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.wxml'] = $gwx16_XC_3( './modules/songrequest/components/searchbtn/searchbtn.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/searchbtn/searchbtn.wxss'] = setCssToHead([".",[1],"home-content{height:auto}\n.",[1],"home-box,.",[1],"home-content{position:relative;width:100%;z-index:50}\n.",[1],"home-box{height:",[0,72],"}\n.",[1],"home-wrap{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,52],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding:0 ",[0,38],";width:",[0,670],"}\n.",[1],"home-search{background:#fff;color:#aeaeae;font-size:",[0,28],";height:",[0,72],";line-height:20px;line-height:",[0,72],";text-align:left;width:",[0,600],"}\n.",[1],"icon-search{margin-right:",[0,22],"}\n.",[1],"icon,.",[1],"icon-search{height:",[0,44],";width:",[0,44],"}\n",],undefined,{path:"./modules/songrequest/components/searchbtn/searchbtn.wxss"});
}$gwx16_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
function gz$gwx16_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-all'])
Z([[7],[3,'singerList']])
Z([3,'index'])
Z([3,'searchSingerInfo'])
Z([3,'list-singer'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'singer-wrap'])
Z([3,'singer-default'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/default-singer.png'])
Z([3,'singer-pic'])
Z([1,true])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'singer-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_4=true;
var x=['./modules/songrequest/components/singerlist/singerlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_4_1()
var tQD=_n('view')
_rz(z,tQD,'class',0,e,s,gg)
var eRD=_v()
_(tQD,eRD)
var bSD=function(xUD,oTD,oVD,gg){
var cXD=_mz(z,'view',['catchtap',3,'class',1,'data-singerid',2],[],xUD,oTD,gg)
var hYD=_n('view')
_rz(z,hYD,'class',6,xUD,oTD,gg)
var oZD=_mz(z,'image',['class',7,'src',1],[],xUD,oTD,gg)
_(hYD,oZD)
var c1D=_mz(z,'image',['class',9,'lazyLoad',1,'mode',2,'src',3],[],xUD,oTD,gg)
_(hYD,c1D)
_(cXD,hYD)
var o2D=_n('view')
_rz(z,o2D,'class',13,xUD,oTD,gg)
var l3D=_oz(z,14,xUD,oTD,gg)
_(o2D,l3D)
_(cXD,o2D)
_(oVD,cXD)
return oVD
}
eRD.wxXCkey=2
_2z(z,1,bSD,e,s,gg,eRD,'item','index','index')
_(r,tQD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxml'] = [$gwx16_XC_4, './modules/songrequest/components/singerlist/singerlist.wxml'];else __wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxml'] = $gwx16_XC_4( './modules/songrequest/components/singerlist/singerlist.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/singerlist/singerlist.wxss'] = setCssToHead([".",[1],"list-all{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin:0 auto;padding:",[0,0]," ",[0,0]," ",[0,170],";width:",[0,670],"}\n.",[1],"list-singer{box-sizing:border-box;height:",[0,254],";padding:0 ",[0,13]," ",[0,64],";text-align:center;width:",[0,166],"}\n.",[1],"singer-wrap{box-sizing:border-box;height:",[0,120],";padding:0 ",[0,10],";position:relative;width:",[0,140],"}\n.",[1],"singer-default{height:",[0,120],";left:50%;position:absolute;top:0;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,120],";z-index:0}\n.",[1],"singer-pic{border-radius:50%;height:",[0,120],";position:relative;width:",[0,120],";z-index:1}\n.",[1],"singer-name{height:",[0,40],";line-height:",[0,40],";margin-top:",[0,30],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,140],"}\n",],undefined,{path:"./modules/songrequest/components/singerlist/singerlist.wxss"});
}$gwx16_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_5 || [];
function gz$gwx16_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([[2,'&&'],[[7],[3,'showSurge']],[1,'padding-top: 0']])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([3,'addSongoforderedList'])
Z([3,'list-row'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z([3,'ordered'])
Z([[7],[3,'showSurge']])
Z([a,[3,'surge-wrap '],[[2,'&&'],[[2,'<'],[[7],[3,'index']],[1,3]],[1,'bold']]])
Z([a,[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([3,'list-content'])
Z([3,'list-pic'])
Z([1,true])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'albumImageUrl']])
Z([3,'list-info-wrap'])
Z([3,'list-name'])
Z([a,[3,'list-song '],[[2,'&&'],[[6],[[7],[3,'item']],[3,'ordered']],[1,'red-ordered']]])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([3,'mv-btn'])
Z([3,'MV'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([3,'list-score'])
Z([3,' 打分 '])
Z([3,'list-person'])
Z([a,[3,'list-singer '],z[19][2]])
Z([a,[[6],[[7],[3,'item']],[3,'singerName']]])
Z([[7],[3,'addSong']])
Z(z[3])
Z([3,'add-song uptop'])
Z([3,'+1'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_5=true;
var x=['./modules/songrequest/components/songlist/songlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_5_1()
var t5D=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
var b7D=function(x9D,o8D,o0D,gg){
var cBE=_mz(z,'view',['catchtap',4,'class',1,'data-songId',2,'data-subId',3,'hoverClass',4],[],x9D,o8D,gg)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,9,x9D,o8D,gg)){hCE.wxVkey=1
var oDE=_n('view')
_rz(z,oDE,'class',10,x9D,o8D,gg)
var cEE=_oz(z,11,x9D,o8D,gg)
_(oDE,cEE)
_(hCE,oDE)
}
var oFE=_n('view')
_rz(z,oFE,'class',12,x9D,o8D,gg)
var lGE=_n('view')
var aHE=_mz(z,'image',['class',13,'lazyLoad',1,'mode',2,'src',3],[],x9D,o8D,gg)
_(lGE,aHE)
_(oFE,lGE)
var tIE=_n('view')
var eJE=_n('view')
_rz(z,eJE,'class',17,x9D,o8D,gg)
var bKE=_n('view')
_rz(z,bKE,'class',18,x9D,o8D,gg)
var oNE=_n('view')
_rz(z,oNE,'class',19,x9D,o8D,gg)
var fOE=_oz(z,20,x9D,o8D,gg)
_(oNE,fOE)
_(bKE,oNE)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,21,x9D,o8D,gg)){oLE.wxVkey=1
var cPE=_n('view')
_rz(z,cPE,'class',22,x9D,o8D,gg)
var hQE=_oz(z,23,x9D,o8D,gg)
_(cPE,hQE)
_(oLE,cPE)
}
var xME=_v()
_(bKE,xME)
if(_oz(z,24,x9D,o8D,gg)){xME.wxVkey=1
var oRE=_n('view')
_rz(z,oRE,'class',25,x9D,o8D,gg)
var cSE=_oz(z,26,x9D,o8D,gg)
_(oRE,cSE)
_(xME,oRE)
}
oLE.wxXCkey=1
xME.wxXCkey=1
_(eJE,bKE)
var oTE=_n('view')
_rz(z,oTE,'class',27,x9D,o8D,gg)
var lUE=_n('view')
_rz(z,lUE,'class',28,x9D,o8D,gg)
var aVE=_oz(z,29,x9D,o8D,gg)
_(lUE,aVE)
_(oTE,lUE)
_(eJE,oTE)
_(tIE,eJE)
_(oFE,tIE)
_(cBE,oFE)
hCE.wxXCkey=1
_(o0D,cBE)
return o0D
}
e6D.wxXCkey=2
_2z(z,2,b7D,e,s,gg,e6D,'item','index','index')
var tWE=_v()
_(t5D,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_n('view')
_rz(z,f3E,'class',32,oZE,bYE,gg)
var c4E=_oz(z,33,oZE,bYE,gg)
_(f3E,c4E)
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=2
_2z(z,30,eXE,e,s,gg,tWE,'item','index','index')
_(r,t5D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/songlist/songlist.wxml'] = [$gwx16_XC_5, './modules/songrequest/components/songlist/songlist.wxml'];else __wxAppCode__['modules/songrequest/components/songlist/songlist.wxml'] = $gwx16_XC_5( './modules/songrequest/components/songlist/songlist.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/components/songlist/songlist.wxss'] = setCssToHead([".",[1],"wrap{padding:",[0,40]," 0 ",[0,150],"}\n.",[1],"list-row,.",[1],"wrap{box-sizing:border-box}\n.",[1],"list-row{display:-webkit-flex;display:flex;height:",[0,144],";-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,28]," ",[0,40],"}\n.",[1],"ordered{background-color:rgba(0,0,0,.06)}\n.",[1],"red-ordered{color:#ed0909}\n.",[1],"list-content{display:-webkit-flex;display:flex;-webkit-justify-content:start;justify-content:start;width:100%}\n.",[1],"surge-wrap{font-size:",[0,36],";line-height:",[0,88],";margin-right:",[0,30],";width:",[0,38],"}\n.",[1],"surge-wrap.",[1],"bold{font-size:",[0,40],";font-weight:700}\n.",[1],"list-pic{background:#aeaeae;border-radius:",[0,10],";height:",[0,88],";width:",[0,88],"}\n.",[1],"mv-btn{background:#fbcf9c;border-radius:",[0,8],";color:#774100;font-size:",[0,20],";font-weight:700;height:",[0,28],";line-height:",[0,28],";margin-left:",[0,8],";text-align:center;width:",[0,40],"}\n.",[1],"list-info-wrap{margin-left:",[0,20],"}\n.",[1],"list-name{-webkit-align-items:center;align-items:center;color:#303030;display:-webkit-flex;display:flex;font-size:",[0,32],"}\n.",[1],"list-person{color:#aeaeae;font-size:",[0,24],";font-weight:700;line-height:",[0,34],"}\n.",[1],"list-top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"list-score{background:#bfbfbf;border-radius:",[0,8],";color:#fff;font-size:",[0,20],";font-weight:700;height:",[0,28],";line-height:",[0,28],";margin-left:",[0,8],";margin-right:",[0,20],";text-align:center;width:",[0,48],"}\n.",[1],"list-song{height:",[0,44],";line-height:",[0,44],";max-width:",[0,380],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"list-singer{display:block;font-weight:700;margin-top:",[0,8],"}\n.",[1],"list-letter{background:#fff;border-radius:",[0,28],";box-shadow:0 2px 6px rgba(0,0,0,.06);color:red;font-size:",[0,26],";font-weight:700;height:",[0,60],";line-height:",[0,60],";text-align:center;width:",[0,120],"}\n.",[1],"list-ordered{background:#fdfafa;border-radius:",[0,8],";box-sizing:border-box;color:#fff;font-size:",[0,20],";margin-right:",[0,20],";padding:0 ",[0,4],"}\n.",[1],"add-song{background:radial-gradient(50% 50% at 50% 50%,rgba(255,198,52,0) 0,rgba(255,198,52,0) 50.52%,rgba(255,160,51,.78) 100%);border-radius:",[0,36],";bottom:",[0,113],";color:#ffb240;font-size:",[0,24],";font-weight:bolder;height:",[0,72],";line-height:",[0,72],";opacity:0;position:fixed;right:",[0,65],";text-align:center;-webkit-transform:scale(.1);transform:scale(.1);width:",[0,72],"}\n.",[1],"add-song.",[1],"uptop{-webkit-animation:uptop 1s linear .3s 1;animation:uptop 1s linear .3s 1;transition:all 1s ease-in-out}\n@-webkit-keyframes uptop{0%{bottom:",[0,113],";opacity:0;-webkit-transform:scale(.1);transform:scale(.1)}\n85%{bottom:",[0,214],";opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n100%{bottom:",[0,214],";opacity:0;-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes uptop{0%{bottom:",[0,113],";opacity:0;-webkit-transform:scale(.1);transform:scale(.1)}\n85%{bottom:",[0,214],";opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n100%{bottom:",[0,214],";opacity:0;-webkit-transform:scale(1);transform:scale(1)}\n}",],undefined,{path:"./modules/songrequest/components/songlist/songlist.wxss"});
}$gwx16_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_6 || [];
function gz$gwx16_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'已点'])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([3,'nav-wrap'])
Z([3,'nav-rea'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'songs']],[3,'length']],[1,0]],[[7],[3,'online']]])
Z([3,'already-tit'])
Z([3,'already-song'])
Z([3,'已点'])
Z([3,'color:#ee0909'])
Z([a,[[6],[[7],[3,'songs']],[3,'length']]])
Z([3,'首歌曲'])
Z([a,[3,'already-sort '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'songs']],[3,'length']],[1,1]],[1,'single']]])
Z([3,'img-upset'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/upset.png'])
Z([3,'shuffList'])
Z([3,'img-letter'])
Z([3,'打乱顺序'])
Z([3,'wrap'])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([3,'deleteSongOforderedList'])
Z([3,'slideShow'])
Z([[7],[3,'slideButtons']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'subId']])
Z(z[24])
Z([[2,'==='],[[7],[3,'showSlide']],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'list-cell'])
Z([3,'list-box'])
Z([3,'list-content'])
Z([3,'list-index'])
Z([a,[3,' '],[[2,'+'],[[7],[3,'index']],[1,1]],[3,' ']])
Z([3,'list-pic'])
Z([[6],[[7],[3,'item']],[3,'albumImageUrl']])
Z([3,'list-info-wrap'])
Z([3,'list-name'])
Z([3,'list-song'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([3,'mv-btn'])
Z([3,'MV'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([3,'list-score'])
Z([3,' 打分 '])
Z([3,'list-person'])
Z([3,'list-singer'])
Z([a,[[6],[[7],[3,'item']],[3,'singerName']]])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([3,'list-top'])
Z([3,'toTop'])
Z([3,'list-letter'])
Z(z[30])
Z(z[31])
Z([3,'顶'])
Z([3,'wrap-bottom'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'songs']],[3,'length']],[1,0]],[[7],[3,'online']]])
Z([3,'empty-wrap'])
Z([3,'empty-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,' 暂无点歌记录,快来点一首 '])
Z([3,'toSearch'])
Z([3,'empty-button'])
Z([3,' 开始点歌 '])
Z([[2,'!'],[[7],[3,'online']]])
Z([3,'cutline-all'])
Z([3,'cutline-pic'])
Z([3,'cutline-img'])
Z([3,'../../images/networkcut.png'])
Z([3,'cutline-letter'])
Z([3,' 断网,无法搜索 '])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_6=true;
var x=['./modules/songrequest/pages/already/already.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_6_1()
var c7E=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,c7E)
var o8E=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var l9E=_n('view')
_rz(z,l9E,'class',7,e,s,gg)
_(o8E,l9E)
_(r,o8E)
var a0E=_n('view')
_rz(z,a0E,'class',8,e,s,gg)
var tAF=_n('view')
_rz(z,tAF,'class',9,e,s,gg)
_(a0E,tAF)
_(r,a0E)
var o6E=_v()
_(r,o6E)
if(_oz(z,10,e,s,gg)){o6E.wxVkey=1
var eBF=_n('view')
var oFF=_n('searchbtn')
_(eBF,oFF)
var bCF=_v()
_(eBF,bCF)
if(_oz(z,11,e,s,gg)){bCF.wxVkey=1
var fGF=_n('view')
var cHF=_n('view')
_rz(z,cHF,'class',12,e,s,gg)
var hIF=_n('view')
_rz(z,hIF,'class',13,e,s,gg)
var oJF=_oz(z,14,e,s,gg)
_(hIF,oJF)
var cKF=_n('text')
_rz(z,cKF,'style',15,e,s,gg)
var oLF=_oz(z,16,e,s,gg)
_(cKF,oLF)
_(hIF,cKF)
var lMF=_oz(z,17,e,s,gg)
_(hIF,lMF)
_(cHF,hIF)
var aNF=_n('view')
_rz(z,aNF,'class',18,e,s,gg)
var tOF=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(aNF,tOF)
var ePF=_mz(z,'view',['catchtap',21,'class',1],[],e,s,gg)
var bQF=_oz(z,23,e,s,gg)
_(ePF,bQF)
_(aNF,ePF)
_(cHF,aNF)
_(fGF,cHF)
var oRF=_n('view')
_rz(z,oRF,'class',24,e,s,gg)
var xSF=_v()
_(oRF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_mz(z,'mp-slideview',['bindbuttontap',27,'bindshow',1,'buttons',2,'data-songId',3,'data-subId',4,'extClass',5,'show',6],[],cVF,fUF,gg)
var oZF=_n('mp-cell')
_rz(z,oZF,'extClass',34,cVF,fUF,gg)
var l1F=_n('view')
_rz(z,l1F,'class',35,cVF,fUF,gg)
var t3F=_n('view')
_rz(z,t3F,'class',36,cVF,fUF,gg)
var e4F=_n('view')
_rz(z,e4F,'class',37,cVF,fUF,gg)
var b5F=_oz(z,38,cVF,fUF,gg)
_(e4F,b5F)
_(t3F,e4F)
var o6F=_n('view')
var x7F=_mz(z,'image',['class',39,'src',1],[],cVF,fUF,gg)
_(o6F,x7F)
_(t3F,o6F)
var o8F=_n('view')
_rz(z,o8F,'class',41,cVF,fUF,gg)
var f9F=_n('view')
_rz(z,f9F,'class',42,cVF,fUF,gg)
var oBG=_n('view')
_rz(z,oBG,'class',43,cVF,fUF,gg)
var cCG=_oz(z,44,cVF,fUF,gg)
_(oBG,cCG)
_(f9F,oBG)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,45,cVF,fUF,gg)){c0F.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',46,cVF,fUF,gg)
var lEG=_oz(z,47,cVF,fUF,gg)
_(oDG,lEG)
_(c0F,oDG)
}
var hAG=_v()
_(f9F,hAG)
if(_oz(z,48,cVF,fUF,gg)){hAG.wxVkey=1
var aFG=_n('view')
_rz(z,aFG,'class',49,cVF,fUF,gg)
var tGG=_oz(z,50,cVF,fUF,gg)
_(aFG,tGG)
_(hAG,aFG)
}
c0F.wxXCkey=1
hAG.wxXCkey=1
_(o8F,f9F)
var eHG=_n('view')
_rz(z,eHG,'class',51,cVF,fUF,gg)
var bIG=_n('view')
_rz(z,bIG,'class',52,cVF,fUF,gg)
var oJG=_oz(z,53,cVF,fUF,gg)
_(bIG,oJG)
_(eHG,bIG)
_(o8F,eHG)
_(t3F,o8F)
_(l1F,t3F)
var a2F=_v()
_(l1F,a2F)
if(_oz(z,54,cVF,fUF,gg)){a2F.wxVkey=1
var xKG=_n('view')
_rz(z,xKG,'class',55,cVF,fUF,gg)
var oLG=_mz(z,'view',['catchtap',56,'class',1,'data-songId',2,'data-subId',3],[],cVF,fUF,gg)
var fMG=_oz(z,60,cVF,fUF,gg)
_(oLG,fMG)
_(xKG,oLG)
_(a2F,xKG)
}
a2F.wxXCkey=1
_(oZF,l1F)
_(cYF,oZF)
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=4
_2z(z,25,oTF,e,s,gg,xSF,'item','index','index')
var cNG=_n('view')
_rz(z,cNG,'class',61,e,s,gg)
_(oRF,cNG)
_(fGF,oRF)
_(bCF,fGF)
}
var oDF=_v()
_(eBF,oDF)
if(_oz(z,62,e,s,gg)){oDF.wxVkey=1
var hOG=_n('view')
_rz(z,hOG,'class',63,e,s,gg)
var oPG=_n('view')
var cQG=_mz(z,'image',['class',64,'src',1],[],e,s,gg)
_(oPG,cQG)
_(hOG,oPG)
var oRG=_n('view')
_rz(z,oRG,'class',66,e,s,gg)
var lSG=_oz(z,67,e,s,gg)
_(oRG,lSG)
_(hOG,oRG)
var aTG=_mz(z,'view',['catchtap',68,'class',1],[],e,s,gg)
var tUG=_oz(z,70,e,s,gg)
_(aTG,tUG)
_(hOG,aTG)
_(oDF,hOG)
}
var xEF=_v()
_(eBF,xEF)
if(_oz(z,71,e,s,gg)){xEF.wxVkey=1
var eVG=_n('view')
_rz(z,eVG,'class',72,e,s,gg)
var bWG=_n('view')
_rz(z,bWG,'class',73,e,s,gg)
var oXG=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(bWG,oXG)
_(eVG,bWG)
var xYG=_n('view')
_rz(z,xYG,'class',76,e,s,gg)
var oZG=_oz(z,77,e,s,gg)
_(xYG,oZG)
_(eVG,xYG)
_(xEF,eVG)
}
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
xEF.wxXCkey=1
_(o6E,eBF)
}
o6E.wxXCkey=1
o6E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/already/already.wxml'] = [$gwx16_XC_6, './modules/songrequest/pages/already/already.wxml'];else __wxAppCode__['modules/songrequest/pages/already/already.wxml'] = $gwx16_XC_6( './modules/songrequest/pages/already/already.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/already/already.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"more-city{padding-bottom:",[0,40],"}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"fixed-rea,.",[1],"nav-rea,.",[1],"nav-wrap{height:",[0,390],";left:0;position:absolute;top:0;width:100%}\n.",[1],"nav-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"already-tit{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,56]," ",[0,20]," ",[0,82]," ",[0,40],";position:relative}\n.",[1],"already-song{font-size:",[0,36],";font-weight:700}\n.",[1],"already-sort{-webkit-align-items:center;align-items:center;color:#ee0909;display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:700}\n.",[1],"single{opacity:.3}\n.",[1],"img-upset{height:",[0,38],";margin-right:",[0,10],";position:relative;width:",[0,38],"}\n.",[1],"wrap{margin-bottom:",[0,56],"}\n.",[1],"list-box,.",[1],"list-cell,.",[1],"wrap{height:",[0,88],"}\n.",[1],"list-box{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"list-index{font-size:",[0,26],";font-weight:700;height:",[0,88],";line-height:",[0,88],";margin-left:",[0,40],"}\n.",[1],"list-content{display:-webkit-flex;display:flex;height:",[0,88],";-webkit-justify-content:start;justify-content:start}\n.",[1],"list-pic{border-radius:",[0,10],";height:",[0,88],";margin-left:",[0,44],";width:",[0,88],"}\n.",[1],"mv-btn{background:#fbcf9c;border-radius:",[0,8],";color:#774100;font-size:",[0,20],";font-weight:700;height:",[0,28],";line-height:",[0,28],";margin-left:",[0,8],";text-align:center;width:",[0,40],"}\n.",[1],"list-info-wrap{margin-left:",[0,20],"}\n.",[1],"list-name{-webkit-align-items:center;align-items:center;color:#303030;display:-webkit-flex;display:flex;font-size:",[0,32],";height:",[0,44],";line-height:",[0,44],"}\n.",[1],"list-person{color:#aeaeae;font-size:",[0,24],";font-weight:700;height:",[0,34],";line-height:",[0,34],"}\n.",[1],"list-top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around}\n.",[1],"list-score{background:#bfbfbf;border-radius:",[0,8],";color:#fff;font-size:",[0,20],";font-weight:700;height:",[0,28],";line-height:",[0,28],";margin-left:",[0,8],";margin-right:",[0,20],";text-align:center;width:",[0,48],"}\n.",[1],"list-song{height:",[0,44],";line-height:",[0,44],";max-width:",[0,180],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"list-singer{display:block;margin-top:",[0,8],"}\n.",[1],"list-letter{background:#fff;border-radius:",[0,28],";box-shadow:0 2px 6px rgba(0,0,0,.06);color:red;font-size:",[0,26],";font-weight:700;height:",[0,60],";line-height:",[0,60],";margin-right:",[0,40],";text-align:center;width:",[0,120],"}\n.",[1],"list-ext{height:",[0,88],";width:",[0,60],"}\n.",[1],"icon-img{background:url(https://static.img.tai.qq.com/mp/songrequest/delete-icon.png);background-position:50%;background-repeat:no-repeat;background-size:",[0,122]," ",[0,88],";position:relative;z-index:100}\n.",[1],"weui-cell.",[1],"list-cell{padding:0}\n.",[1],"empty-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding-top:",[0,200],";position:relative}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],";margin:",[0,48]," 0}\n.",[1],"empty-pic{width:100%}\n.",[1],"empty-img{display:block;height:",[0,402],";width:",[0,402],"}\n.",[1],"empty-button{background:#ee0909;border-radius:",[0,40],";color:#fff;height:",[0,80],";letter-spacing:- ",[0,.6],";line-height:",[0,80],";text-align:center;width:",[0,360],"}\n.",[1],"cutline-all{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding-top:",[0,290],";position:relative}\n.",[1],"cutline-img{height:",[0,250],";width:",[0,402],"}\n.",[1],"cutline-letter{color:#aeaeae;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],";margin:",[0,48]," 0;width:",[0,180],"}\n.",[1],"wrap-bottom{height:",[0,50],";opacity:0;position:relative;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/already/already.wxss:1:1)",{path:"./modules/songrequest/pages/already/already.wxss"});
}$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onMessage'])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./modules/songrequest/pages/auth/auth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
var c2G=_mz(z,'web-view',['bindmessage',0,'src',1],[],e,s,gg)
_(r,c2G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/auth/auth.wxml'] = [$gwx16_XC_7, './modules/songrequest/pages/auth/auth.wxml'];else __wxAppCode__['modules/songrequest/pages/auth/auth.wxml'] = $gwx16_XC_7( './modules/songrequest/pages/auth/auth.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/auth/auth.wxss'] = setCssToHead([],undefined,{path:"./modules/songrequest/pages/auth/auth.wxss"});
}$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,'点歌台'])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([3,'nav-wrap'])
Z([3,'nav-rea'])
Z([3,'home-tab'])
Z([3,'tab-router'])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'tab-tit'])
Z([3,'checkCurrentTab'])
Z([3,'tab-singer'])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([3,'tab-text'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'==='],[[7],[3,'state']],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'tab-line'])
Z([3,'tab-content'])
Z([[2,'==='],[[7],[3,'state']],[1,'singer']])
Z([3,'ranks-all'])
Z([[7],[3,'singerAreaData']])
Z(z[14])
Z([3,'singerAreaClick'])
Z([a,[3,'ranks-btn '],[[2,'&&'],[[2,'==='],[[7],[3,'singerArea']],[[6],[[7],[3,'item']],[3,'singerArea']]],[1,'ranks-first']]])
Z([[6],[[7],[3,'item']],[3,'singerArea']])
Z([a,z[20][1]])
Z(z[25])
Z([[7],[3,'singerRanksData']])
Z(z[14])
Z([3,'singerRanksClick'])
Z([a,z[29][1],[[2,'&&'],[[2,'==='],[[7],[3,'singerType']],[[6],[[7],[3,'item']],[3,'singerType']]],[1,'ranks-first']]])
Z([[6],[[7],[3,'item']],[3,'singerType']])
Z([a,z[20][1]])
Z([[7],[3,'cities']])
Z([[6],[[7],[3,'singerList']],[3,'length']])
Z([3,'singer-list'])
Z([[7],[3,'singerList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'network']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'network'])
Z([[2,'==='],[[7],[3,'state']],[1,'list']])
Z(z[25])
Z([3,'margin-bottom: 0;'])
Z([3,'subItem'])
Z([[7],[3,'ranksSubTypes']])
Z(z[14])
Z([3,'ranksSubItemClick'])
Z([a,z[29][1],[[2,'&&'],[[2,'==='],[[7],[3,'subType']],[[7],[3,'subItem']]],[1,'ranks-first']]])
Z([[7],[3,'subItem']])
Z([a,[3,' '],[[7],[3,'subItem']]])
Z([3,'hotItem'])
Z([[7],[3,'hotCitySliceData']])
Z(z[14])
Z([[2,'==='],[[7],[3,'rankType']],[1,'CITY']])
Z([3,'hotCitySlice'])
Z([a,[3,'ranks-btn  '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'hotItem']],[3,'code']],[[7],[3,'code']]],[1,'ranks-first']]])
Z([[6],[[7],[3,'hotItem']],[3,'code']])
Z([a,z[54][1],[[6],[[7],[3,'hotItem']],[3,'name']],z[54][1]])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z(z[43])
Z(z[44])
Z([[2,'==='],[[7],[3,'state']],[1,'surge']])
Z(z[64])
Z([3,'true'])
Z([[7],[3,'surgeSongList']])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./modules/songrequest/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var o4G=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,o4G)
var c5G=_mz(z,'view',['bind:touchstart',5,'class',1,'style',2],[],e,s,gg)
var o6G=_n('view')
_rz(z,o6G,'class',8,e,s,gg)
_(c5G,o6G)
_(r,c5G)
var l7G=_n('view')
_rz(z,l7G,'class',9,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',10,e,s,gg)
_(l7G,a8G)
_(r,l7G)
var t9G=_n('searchbtn')
_(r,t9G)
var e0G=_n('view')
_rz(z,e0G,'class',11,e,s,gg)
var bAH=_n('view')
_rz(z,bAH,'class',12,e,s,gg)
var oBH=_v()
_(bAH,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_n('view')
_rz(z,oHH,'class',15,fEH,oDH,gg)
var cIH=_mz(z,'view',['catchtap',16,'class',1,'data-state',2],[],fEH,oDH,gg)
var lKH=_n('view')
_rz(z,lKH,'class',19,fEH,oDH,gg)
var aLH=_oz(z,20,fEH,oDH,gg)
_(lKH,aLH)
_(cIH,lKH)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,21,fEH,oDH,gg)){oJH.wxVkey=1
var tMH=_n('view')
_rz(z,tMH,'class',22,fEH,oDH,gg)
_(oJH,tMH)
}
oJH.wxXCkey=1
_(oHH,cIH)
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=2
_2z(z,13,xCH,e,s,gg,oBH,'item','index','index')
_(e0G,bAH)
var eNH=_n('view')
_rz(z,eNH,'class',23,e,s,gg)
var bOH=_n('scroll-view')
var oPH=_v()
_(bOH,oPH)
if(_oz(z,24,e,s,gg)){oPH.wxVkey=1
var fSH=_n('view')
var hUH=_n('view')
_rz(z,hUH,'class',25,e,s,gg)
var oVH=_v()
_(hUH,oVH)
var cWH=function(lYH,oXH,aZH,gg){
var e2H=_n('view')
var b3H=_mz(z,'view',['catchtap',28,'class',1,'data-singerArea',2],[],lYH,oXH,gg)
var o4H=_oz(z,31,lYH,oXH,gg)
_(b3H,o4H)
_(e2H,b3H)
_(aZH,e2H)
return aZH
}
oVH.wxXCkey=2
_2z(z,26,cWH,e,s,gg,oVH,'item','index','index')
_(fSH,hUH)
var x5H=_n('view')
_rz(z,x5H,'class',32,e,s,gg)
var o6H=_v()
_(x5H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_n('view')
var lCI=_mz(z,'view',['catchtap',35,'class',1,'data-singerType',2],[],h9H,c8H,gg)
var aDI=_oz(z,38,h9H,c8H,gg)
_(lCI,aDI)
_(oBI,lCI)
_(o0H,oBI)
return o0H
}
o6H.wxXCkey=2
_2z(z,33,f7H,e,s,gg,o6H,'item','index','index')
_(fSH,x5H)
var tEI=_n('areaview')
_rz(z,tEI,'cities',39,e,s,gg)
_(fSH,tEI)
var cTH=_v()
_(fSH,cTH)
if(_oz(z,40,e,s,gg)){cTH.wxVkey=1
var eFI=_n('view')
_rz(z,eFI,'class',41,e,s,gg)
var bGI=_n('singerlist')
_rz(z,bGI,'singerList',42,e,s,gg)
_(eFI,bGI)
_(cTH,eFI)
}
else if(_oz(z,43,e,s,gg)){cTH.wxVkey=2
var oHI=_n('view')
_rz(z,oHI,'class',44,e,s,gg)
var xII=_n('network')
_(oHI,xII)
_(cTH,oHI)
}
cTH.wxXCkey=1
cTH.wxXCkey=3
cTH.wxXCkey=3
_(oPH,fSH)
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,45,e,s,gg)){xQH.wxVkey=1
var oJI=_n('view')
var cLI=_mz(z,'view',['class',46,'style',1],[],e,s,gg)
var hMI=_v()
_(cLI,hMI)
var oNI=function(oPI,cOI,lQI,gg){
var tSI=_n('view')
var eTI=_mz(z,'view',['catchtap',51,'class',1,'data-name',2],[],oPI,cOI,gg)
var bUI=_oz(z,54,oPI,cOI,gg)
_(eTI,bUI)
_(tSI,eTI)
_(lQI,tSI)
return lQI
}
hMI.wxXCkey=2
_2z(z,49,oNI,e,s,gg,hMI,'subItem','index','index')
var oVI=_v()
_(cLI,oVI)
var xWI=function(fYI,oXI,cZI,gg){
var o2I=_n('view')
var c3I=_v()
_(o2I,c3I)
if(_oz(z,58,fYI,oXI,gg)){c3I.wxVkey=1
var o4I=_mz(z,'view',['catchtap',59,'class',1,'data-code',2],[],fYI,oXI,gg)
var l5I=_oz(z,62,fYI,oXI,gg)
_(o4I,l5I)
_(c3I,o4I)
}
c3I.wxXCkey=1
_(cZI,o2I)
return cZI
}
oVI.wxXCkey=2
_2z(z,56,xWI,e,s,gg,oVI,'hotItem','index','index')
_(oJI,cLI)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,63,e,s,gg)){fKI.wxVkey=1
var a6I=_n('view')
var t7I=_mz(z,'songlist',['bind:uploadList',64,'songs',1],[],e,s,gg)
_(a6I,t7I)
_(fKI,a6I)
}
else if(_oz(z,66,e,s,gg)){fKI.wxVkey=2
var e8I=_n('view')
_rz(z,e8I,'class',67,e,s,gg)
var b9I=_n('network')
_(e8I,b9I)
_(fKI,e8I)
}
fKI.wxXCkey=1
fKI.wxXCkey=3
fKI.wxXCkey=3
_(xQH,oJI)
}
var oRH=_v()
_(bOH,oRH)
if(_oz(z,68,e,s,gg)){oRH.wxVkey=1
var o0I=_n('view')
var xAJ=_mz(z,'songlist',['bind:uploadList',69,'showSurge',1,'songs',2],[],e,s,gg)
_(o0I,xAJ)
_(oRH,o0I)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
xQH.wxXCkey=1
xQH.wxXCkey=3
oRH.wxXCkey=1
oRH.wxXCkey=3
_(eNH,bOH)
_(e0G,eNH)
_(r,e0G)
var oBJ=_n('note')
_rz(z,oBJ,'bind:syncSongList',72,e,s,gg)
_(r,oBJ)
var fCJ=_n('protocol-modal')
_(r,fCJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = [$gwx16_XC_8, './modules/songrequest/pages/index/index.wxml'];else __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = $gwx16_XC_8( './modules/songrequest/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/index/index.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"fixed-rea,.",[1],"nav-rea,.",[1],"nav-wrap{height:",[0,390],";left:0;position:absolute;top:0;width:100%}\n.",[1],"nav-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"home-content{height:auto}\n.",[1],"home-box,.",[1],"home-content{position:relative;width:100%;z-index:50}\n.",[1],"home-box{height:",[0,72],"}\n.",[1],"home-wrap{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,52],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding:0 ",[0,38],";width:",[0,670],"}\n.",[1],"home-search{background:#fff;height:",[0,72],";width:",[0,600],"}\n.",[1],"icon-search{margin-right:",[0,22],"}\n.",[1],"icon,.",[1],"icon-search{height:",[0,44],";width:",[0,44],"}\n.",[1],"home-tab{margin-top:",[0,54],"}\n.",[1],"tab-router{-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,134],"}\n.",[1],"tab-router,.",[1],"tab-tit{box-sizing:border-box;display:-webkit-flex;display:flex}\n.",[1],"tab-tit{-webkit-justify-content:center;justify-content:center;padding-bottom:",[0,56],"}\n.",[1],"tab-singer{font-size:",[0,36],";height:",[0,50],";line-height:",[0,50],";position:relative;text-align:center;width:100%}\n.",[1],"active,.",[1],"tab-singer{font-weight:700}\n.",[1],"tab-text{position:relative;z-index:3}\n.",[1],"tab-line{background:rgba(238,9,9,.5);border-radius:",[0,15],";bottom:0;height:",[0,16],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:100%;z-index:1}\n.",[1],"hot-tit{color:#000;font-size:",[0,36],";font-weight:700;margin-left:",[0,40],";padding-bottom:",[0,30],"}\n.",[1],"singer-list{margin-top:",[0,72],"}\n.",[1],"ranks-all{color:#303030;display:-webkit-flex;display:flex;font-size:",[0,26],";-webkit-justify-content:start;justify-content:start;margin-bottom:",[0,20],";margin-left:",[0,40],"}\n.",[1],"ranks-btn{background:#fff;border-radius:",[0,56],";box-shadow:0 2px 6px 0 rgba(0,0,0,.06);height:",[0,60],";line-height:",[0,60],";margin-left:",[0,16],";text-align:center;width:",[0,120],"}\n.",[1],"ranks-first{background:#ee0909;color:#fff}\n.",[1],"network{height:",[0,500],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/index/index.wxss:1:1)",{path:"./modules/songrequest/pages/index/index.wxss"});
}$gwx16_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
function gz$gwx16_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'更多城市'])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([3,'nav-wrap'])
Z([3,'nav-rea'])
Z([3,'more-city'])
Z([3,'city-tit'])
Z([3,'热门城市'])
Z([3,'hot-city'])
Z([[7],[3,'cities']])
Z([3,'index'])
Z([3,'onCityTap'])
Z([3,'city-all'])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'city-single'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'name']],[3,' ']])
Z(z[11])
Z([3,'全国各省'])
Z(z[13])
Z([[7],[3,'provinces']])
Z(z[15])
Z([3,'onProvinceTap'])
Z(z[17])
Z([[7],[3,'item']])
Z(z[20])
Z([a,z[21][1],[[7],[3,'item']],z[21][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_9=true;
var x=['./modules/songrequest/pages/morecity/morecity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_9_1()
var hEJ=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,hEJ)
var oFJ=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var cGJ=_n('view')
_rz(z,cGJ,'class',7,e,s,gg)
_(oFJ,cGJ)
_(r,oFJ)
var oHJ=_n('view')
_rz(z,oHJ,'class',8,e,s,gg)
var lIJ=_n('view')
_rz(z,lIJ,'class',9,e,s,gg)
_(oHJ,lIJ)
_(r,oHJ)
var aJJ=_n('view')
_rz(z,aJJ,'class',10,e,s,gg)
var tKJ=_n('view')
_rz(z,tKJ,'class',11,e,s,gg)
var eLJ=_n('p')
var bMJ=_oz(z,12,e,s,gg)
_(eLJ,bMJ)
_(tKJ,eLJ)
_(aJJ,tKJ)
var oNJ=_n('view')
_rz(z,oNJ,'class',13,e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
var oPJ=function(cRJ,fQJ,hSJ,gg){
var cUJ=_mz(z,'view',['catchtap',16,'class',1,'data-code',2,'data-name',3],[],cRJ,fQJ,gg)
var oVJ=_n('view')
_rz(z,oVJ,'class',20,cRJ,fQJ,gg)
var lWJ=_oz(z,21,cRJ,fQJ,gg)
_(oVJ,lWJ)
_(cUJ,oVJ)
_(hSJ,cUJ)
return hSJ
}
xOJ.wxXCkey=2
_2z(z,14,oPJ,e,s,gg,xOJ,'item','index','index')
_(aJJ,oNJ)
var aXJ=_n('view')
_rz(z,aXJ,'class',22,e,s,gg)
var tYJ=_n('p')
var eZJ=_oz(z,23,e,s,gg)
_(tYJ,eZJ)
_(aXJ,tYJ)
_(aJJ,aXJ)
var b1J=_n('view')
_rz(z,b1J,'class',24,e,s,gg)
var o2J=_v()
_(b1J,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_mz(z,'view',['catchtap',27,'class',1,'data-name',2],[],f5J,o4J,gg)
var c9J=_n('view')
_rz(z,c9J,'class',30,f5J,o4J,gg)
var o0J=_oz(z,31,f5J,o4J,gg)
_(c9J,o0J)
_(o8J,c9J)
_(c6J,o8J)
return c6J
}
o2J.wxXCkey=2
_2z(z,25,x3J,e,s,gg,o2J,'item','index','index')
_(aJJ,b1J)
_(r,aJJ)
var lAK=_n('note')
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/morecity/morecity.wxml'] = [$gwx16_XC_9, './modules/songrequest/pages/morecity/morecity.wxml'];else __wxAppCode__['modules/songrequest/pages/morecity/morecity.wxml'] = $gwx16_XC_9( './modules/songrequest/pages/morecity/morecity.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/morecity/morecity.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"more-city{padding-bottom:",[0,40],"}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"fixed-rea,.",[1],"nav-rea,.",[1],"nav-wrap{height:",[0,390],";left:0;position:absolute;top:0;width:100%}\n.",[1],"nav-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"hot-city{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-left:",[0,16],";margin-right:",[0,40],";position:relative;width:100%}\n.",[1],"city-tit{color:#000;font-size:",[0,36],";font-weight:700;margin-left:",[0,40],";padding-bottom:",[0,30],";position:relative}\n.",[1],"city-single{background:#fff;border-radius:",[0,58],";color:#000;font-size:",[0,28],";height:",[0,72],";line-height:",[0,72],";margin-bottom:",[0,16],";margin-left:",[0,24],";text-align:center;width:",[0,148],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/morecity/morecity.wxss:1:1)",{path:"./modules/songrequest/pages/morecity/morecity.wxss"});
}$gwx16_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_10 || [];
function gz$gwx16_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'更多城市'])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([3,'nav-wrap'])
Z([3,'nav-rea'])
Z([3,'more-city'])
Z([3,'city-tit'])
Z([a,[[7],[3,'provinceName']]])
Z([[2,'!=='],[[6],[[7],[3,'cities']],[3,'length']],[1,0]])
Z([3,'hot-city'])
Z([[7],[3,'cities']])
Z([3,'index'])
Z([3,'onCityTap'])
Z([3,'city-all'])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([3,'city-single'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'name']],[3,' ']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'cities']],[3,'length']],[1,0]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'empoty-area'])
Z([3,'empty-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,' 暂无相关数据 '])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_10=true;
var x=['./modules/songrequest/pages/morecitydetail/morecitydetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_10_1()
var tCK=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,tCK)
var eDK=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var bEK=_n('view')
_rz(z,bEK,'class',7,e,s,gg)
_(eDK,bEK)
_(r,eDK)
var oFK=_n('view')
_rz(z,oFK,'class',8,e,s,gg)
var xGK=_n('view')
_rz(z,xGK,'class',9,e,s,gg)
_(oFK,xGK)
_(r,oFK)
var oHK=_n('view')
_rz(z,oHK,'class',10,e,s,gg)
var hKK=_n('view')
_rz(z,hKK,'class',11,e,s,gg)
var oLK=_n('p')
var cMK=_oz(z,12,e,s,gg)
_(oLK,cMK)
_(hKK,oLK)
_(oHK,hKK)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,13,e,s,gg)){fIK.wxVkey=1
var oNK=_n('view')
_rz(z,oNK,'class',14,e,s,gg)
var lOK=_v()
_(oNK,lOK)
var aPK=function(eRK,tQK,bSK,gg){
var xUK=_mz(z,'view',['catchtap',17,'class',1,'data-code',2,'data-name',3],[],eRK,tQK,gg)
var oVK=_n('view')
_rz(z,oVK,'class',21,eRK,tQK,gg)
var fWK=_oz(z,22,eRK,tQK,gg)
_(oVK,fWK)
_(xUK,oVK)
_(bSK,xUK)
return bSK
}
lOK.wxXCkey=2
_2z(z,15,aPK,e,s,gg,lOK,'item','index','index')
_(fIK,oNK)
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,23,e,s,gg)){cJK.wxVkey=1
var cXK=_n('view')
_rz(z,cXK,'class',24,e,s,gg)
var hYK=_n('view')
var oZK=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(hYK,oZK)
_(cXK,hYK)
var c1K=_n('view')
_rz(z,c1K,'class',27,e,s,gg)
var o2K=_oz(z,28,e,s,gg)
_(c1K,o2K)
_(cXK,c1K)
_(cJK,cXK)
}
fIK.wxXCkey=1
cJK.wxXCkey=1
_(r,oHK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxml'] = [$gwx16_XC_10, './modules/songrequest/pages/morecitydetail/morecitydetail.wxml'];else __wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxml'] = $gwx16_XC_10( './modules/songrequest/pages/morecitydetail/morecitydetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/morecitydetail/morecitydetail.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"more-city{padding-bottom:",[0,40],"}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"fixed-rea,.",[1],"nav-rea,.",[1],"nav-wrap{height:",[0,390],";left:0;position:absolute;top:0;width:100%}\n.",[1],"nav-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"hot-city{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-left:",[0,16],";margin-right:",[0,40],";position:relative;width:100%}\n.",[1],"city-tit{color:#000;font-size:",[0,36],";font-weight:700;margin-left:",[0,40],";padding-bottom:",[0,30],";position:relative}\n.",[1],"city-single{background:#fff;border-radius:",[0,58],";color:#000;font-size:",[0,28],";height:",[0,72],";line-height:",[0,72],";margin-bottom:",[0,16],";margin-left:",[0,24],";text-align:center;width:",[0,148],"}\n.",[1],"empoty-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding-top:",[0,200],";position:relative}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],";margin:",[0,48]," 0}\n.",[1],"empty-img{display:block;height:",[0,402],";width:",[0,402],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/morecitydetail/morecitydetail.wxss:1:1)",{path:"./modules/songrequest/pages/morecitydetail/morecitydetail.wxss"});
}$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'handleWrapTap'])
Z([3,'wrap'])
Z([a,[3,'padding-top:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([[7],[3,'network']])
Z([3,'wrap-bg'])
Z([[2,'?:'],[[6],[[7],[3,'songs']],[3,'length']],[[6],[[6],[[7],[3,'songs']],[1,0]],[3,'albumImageUrl']],[1,'https://static.img.tai.qq.com/mp/songrequest/musicdesk-default-bg.png']])
Z([3,'filter: blur(100rpx);'])
Z([3,'wrap-bg-mask'])
Z([3,'wrap-content'])
Z([a,[3,'height: calc(100vh - '],z[8][2],[3,'px)']])
Z([3,'current-song'])
Z([3,'max-song-name'])
Z([a,[3,'current-song-name '],[[2,'&&'],[[7],[3,'scrollText']],[1,'scroll-text']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'songs']],[3,'length']],[[6],[[6],[[7],[3,'songs']],[1,0]],[3,'name']],[1,'']]])
Z([[2,'>='],[[6],[[7],[3,'songs']],[3,'length']],[1,2]])
Z([3,'next-song'])
Z([a,[3,'下一首：'],[[6],[[6],[[7],[3,'songs']],[1,1]],[3,'name']]])
Z([3,'song-center'])
Z([[2,'!'],[[7],[3,'lyricsStatus']]])
Z([3,'song-center-img'])
Z([[2,'?:'],[[6],[[7],[3,'songs']],[3,'length']],[[6],[[6],[[7],[3,'songs']],[1,0]],[3,'albumImageUrl']],[1,'']])
Z([3,'song-lyrics'])
Z([[7],[3,'scrollTop']])
Z([1,true])
Z([[6],[[7],[3,'kgLyricList']],[3,'length']])
Z([[7],[3,'kgLyricList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'lyrics-item'])
Z([a,[[7],[3,'item']]])
Z([3,'song-footer'])
Z([3,'operate'])
Z([3,'openWalkers'])
Z([3,'operate-item'])
Z([3,'operate-img'])
Z([a,[3,'https://static.img.tai.qq.com/mp/songrequest/walkers'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'kgStatus']],[3,'accompanimentStatus']],[1,1]],[1,'-active'],[1,'']],[3,'.png?v\x3d1']])
Z([[2,'==='],[[6],[[7],[3,'kgStatus']],[3,'accompanimentStatus']],[1,1]])
Z([3,'operate-text red-text'])
Z([3,'原唱开'])
Z([3,'operate-text'])
Z([3,'原唱关'])
Z([3,'openCadence'])
Z(z[39])
Z(z[40])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/cadence.png?v\x3d1'])
Z(z[45])
Z([3,'调音'])
Z([3,'showLyrics'])
Z(z[39])
Z(z[40])
Z([a,[3,'https://static.img.tai.qq.com/mp/songrequest/lyrics'],[[2,'?:'],[[7],[3,'lyricsStatus']],[1,'-active'],[1,'']],z[41][3]])
Z([a,[3,'operate-text '],[[2,'&&'],[[7],[3,'lyricsStatus']],[1,'red-text']]])
Z([3,'歌词'])
Z([3,'openSongList'])
Z(z[39])
Z(z[40])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/song-list.png?v\x3d1'])
Z(z[45])
Z([3,'已点'])
Z([3,'control'])
Z([3,'handleAgainTap'])
Z([3,'control-left'])
Z([3,'hover-btn'])
Z([3,'control-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/again.png'])
Z([3,'setPlay'])
Z([3,'control-center'])
Z(z[69])
Z([a,[3,'https://static.img.tai.qq.com/mp/songrequest/'],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'kgStatus']],[3,'playStatus']],[1,2]],[1,'play'],[1,'pause']],[3,'.png?v\x3d2']])
Z([3,'handleNextTap'])
Z([3,'control-right'])
Z(z[68])
Z(z[69])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/next.png'])
Z([3,'syncSongList'])
Z([3,'note-comp'])
Z(z[2])
Z([a,[3,'cadence-content '],[[2,'&&'],[[7],[3,'showCadence']],[1,'show']]])
Z([3,'cadence-title'])
Z([3,'调音设置'])
Z([3,'accompany'])
Z([3,'cadence-item-title'])
Z([3,'伴奏'])
Z([3,'handleCadence'])
Z([3,'slide-wrap'])
Z(z[86])
Z([3,'slide-line'])
Z([3,'redline'])
Z([a,[3,'width: '],[[7],[3,'accompanyLeft']],z[8][3]])
Z([3,'onAccompanyTouchMove'])
Z([3,'slide-box'])
Z(z[86])
Z([a,[3,'transform:translate('],z[94][2],[3,'px, -50%); transition-duration:'],[[7],[3,'duration']],[3,'ms;']])
Z([3,'slide-btn'])
Z([3,'microphone'])
Z(z[87])
Z([3,'麦克风'])
Z(z[89])
Z(z[90])
Z(z[100])
Z(z[92])
Z(z[93])
Z([a,z[94][1],[[7],[3,'microphoneLeft']],z[8][3]])
Z(z[95])
Z(z[96])
Z(z[100])
Z([a,z[98][1],z[108][2],z[98][3],z[98][4],z[98][5]])
Z(z[99])
Z([3,'tone-sandhi'])
Z(z[87])
Z([3,'变调'])
Z([3,'tone-sandhi-wrap'])
Z([3,'setToneSandhi'])
Z([3,'tone-sandhi-left'])
Z([3,'minus'])
Z([3,'tone-sandhi-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/minus.png'])
Z([3,'tone-sandhi-center'])
Z([1,10])
Z(z[32])
Z([a,[3,'tone-sandhi-item '],[[2,'&&'],[[2,'<'],[[7],[3,'index']],[[6],[[7],[3,'kgStatus']],[3,'transitionVoice']]],[1,'red-bg']]])
Z([a,[3,'height: '],[[2,'+'],[1,15],[[2,'*'],[[7],[3,'index']],[1,4.5]]],[3,'rpx;']])
Z(z[118])
Z([3,'tone-sandhi-right'])
Z([3,'add'])
Z(z[121])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/add.png'])
Z(z[47])
Z([3,'cadence-footer'])
Z([3,'关闭'])
Z([[7],[3,'showNotSong']])
Z([3,'stopTouchMove'])
Z([3,'reLaunchIndex'])
Z([3,'mask'])
Z([3,'not-song'])
Z([3,'not-song-title'])
Z([3,'所有歌曲已唱完'])
Z(z[138])
Z([3,'not-song-btn'])
Z([3,'继续点歌'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./modules/songrequest/pages/musicdesk/musicdesk.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var t5K=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,t5K)
var e6K=_mz(z,'view',['bind:touchstart',5,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var b7K=_v()
_(e6K,b7K)
if(_oz(z,9,e,s,gg)){b7K.wxVkey=1
var o8K=_n('view')
_rz(z,o8K,'class',10,e,s,gg)
var x9K=_mz(z,'image',['src',11,'style',1],[],e,s,gg)
_(o8K,x9K)
var o0K=_n('view')
_rz(z,o0K,'class',13,e,s,gg)
_(o8K,o0K)
_(b7K,o8K)
var fAL=_mz(z,'view',['class',14,'style',1],[],e,s,gg)
var hCL=_n('view')
_rz(z,hCL,'class',16,e,s,gg)
var oDL=_n('view')
_rz(z,oDL,'class',17,e,s,gg)
var cEL=_n('view')
_rz(z,cEL,'class',18,e,s,gg)
var oFL=_oz(z,19,e,s,gg)
_(cEL,oFL)
_(oDL,cEL)
_(hCL,oDL)
_(fAL,hCL)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,20,e,s,gg)){cBL.wxVkey=1
var lGL=_n('view')
_rz(z,lGL,'class',21,e,s,gg)
var aHL=_oz(z,22,e,s,gg)
_(lGL,aHL)
_(cBL,lGL)
}
var tIL=_n('view')
_rz(z,tIL,'class',23,e,s,gg)
var eJL=_v()
_(tIL,eJL)
if(_oz(z,24,e,s,gg)){eJL.wxVkey=1
var bKL=_n('view')
_rz(z,bKL,'class',25,e,s,gg)
var oLL=_n('image')
_rz(z,oLL,'src',26,e,s,gg)
_(bKL,oLL)
_(eJL,bKL)
}
else{eJL.wxVkey=2
var xML=_mz(z,'scroll-view',['class',27,'scrollTop',1,'scrollY',2],[],e,s,gg)
var oNL=_v()
_(xML,oNL)
if(_oz(z,30,e,s,gg)){oNL.wxVkey=1
var fOL=_v()
_(oNL,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_v()
_(cSL,lUL)
if(_oz(z,33,oRL,hQL,gg)){lUL.wxVkey=1
var aVL=_n('view')
_rz(z,aVL,'class',34,oRL,hQL,gg)
var tWL=_oz(z,35,oRL,hQL,gg)
_(aVL,tWL)
_(lUL,aVL)
}
lUL.wxXCkey=1
return cSL
}
fOL.wxXCkey=2
_2z(z,31,cPL,e,s,gg,fOL,'item','index','index')
}
oNL.wxXCkey=1
_(eJL,xML)
}
eJL.wxXCkey=1
_(fAL,tIL)
var eXL=_n('view')
_rz(z,eXL,'class',36,e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',37,e,s,gg)
var oZL=_mz(z,'view',['catchtap',38,'class',1],[],e,s,gg)
var o2L=_n('view')
_rz(z,o2L,'class',40,e,s,gg)
var f3L=_n('image')
_rz(z,f3L,'src',41,e,s,gg)
_(o2L,f3L)
_(oZL,o2L)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,42,e,s,gg)){x1L.wxVkey=1
var c4L=_n('view')
_rz(z,c4L,'class',43,e,s,gg)
var h5L=_oz(z,44,e,s,gg)
_(c4L,h5L)
_(x1L,c4L)
}
else{x1L.wxVkey=2
var o6L=_n('view')
_rz(z,o6L,'class',45,e,s,gg)
var c7L=_oz(z,46,e,s,gg)
_(o6L,c7L)
_(x1L,o6L)
}
x1L.wxXCkey=1
_(bYL,oZL)
var o8L=_mz(z,'view',['catchtap',47,'class',1],[],e,s,gg)
var l9L=_n('view')
_rz(z,l9L,'class',49,e,s,gg)
var a0L=_n('image')
_rz(z,a0L,'src',50,e,s,gg)
_(l9L,a0L)
_(o8L,l9L)
var tAM=_n('view')
_rz(z,tAM,'class',51,e,s,gg)
var eBM=_oz(z,52,e,s,gg)
_(tAM,eBM)
_(o8L,tAM)
_(bYL,o8L)
var bCM=_mz(z,'view',['catchtap',53,'class',1],[],e,s,gg)
var oDM=_n('view')
_rz(z,oDM,'class',55,e,s,gg)
var xEM=_n('image')
_rz(z,xEM,'src',56,e,s,gg)
_(oDM,xEM)
_(bCM,oDM)
var oFM=_n('view')
_rz(z,oFM,'class',57,e,s,gg)
var fGM=_oz(z,58,e,s,gg)
_(oFM,fGM)
_(bCM,oFM)
_(bYL,bCM)
var cHM=_mz(z,'view',['catchtap',59,'class',1],[],e,s,gg)
var hIM=_n('view')
_rz(z,hIM,'class',61,e,s,gg)
var oJM=_n('image')
_rz(z,oJM,'src',62,e,s,gg)
_(hIM,oJM)
_(cHM,hIM)
var cKM=_n('view')
_rz(z,cKM,'class',63,e,s,gg)
var oLM=_oz(z,64,e,s,gg)
_(cKM,oLM)
_(cHM,cKM)
_(bYL,cHM)
_(eXL,bYL)
var lMM=_n('view')
_rz(z,lMM,'class',65,e,s,gg)
var aNM=_mz(z,'view',['catchtap',66,'class',1,'hoverClass',2],[],e,s,gg)
var tOM=_n('view')
_rz(z,tOM,'class',69,e,s,gg)
var ePM=_n('image')
_rz(z,ePM,'src',70,e,s,gg)
_(tOM,ePM)
_(aNM,tOM)
_(lMM,aNM)
var bQM=_mz(z,'view',['catchtap',71,'class',1],[],e,s,gg)
var oRM=_n('view')
_rz(z,oRM,'class',73,e,s,gg)
var xSM=_n('image')
_rz(z,xSM,'src',74,e,s,gg)
_(oRM,xSM)
_(bQM,oRM)
_(lMM,bQM)
var oTM=_mz(z,'view',['catchtap',75,'class',1,'hoverClass',2],[],e,s,gg)
var fUM=_n('view')
_rz(z,fUM,'class',78,e,s,gg)
var cVM=_n('image')
_rz(z,cVM,'src',79,e,s,gg)
_(fUM,cVM)
_(oTM,fUM)
_(lMM,oTM)
_(eXL,lMM)
_(fAL,eXL)
cBL.wxXCkey=1
_(b7K,fAL)
}
else{b7K.wxVkey=2
var hWM=_n('network')
_(b7K,hWM)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
_(r,e6K)
var oXM=_mz(z,'note',['bindsyncSongList',80,'id',1,'showNote',2],[],e,s,gg)
_(r,oXM)
var cYM=_n('view')
_rz(z,cYM,'class',83,e,s,gg)
var oZM=_n('view')
_rz(z,oZM,'class',84,e,s,gg)
var l1M=_oz(z,85,e,s,gg)
_(oZM,l1M)
_(cYM,oZM)
var a2M=_n('view')
_rz(z,a2M,'class',86,e,s,gg)
var t3M=_n('view')
_rz(z,t3M,'class',87,e,s,gg)
var e4M=_oz(z,88,e,s,gg)
_(t3M,e4M)
_(a2M,t3M)
var b5M=_mz(z,'view',['catchtap',89,'class',1,'data-type',2],[],e,s,gg)
var o6M=_n('view')
_rz(z,o6M,'class',92,e,s,gg)
var x7M=_mz(z,'view',['class',93,'style',1],[],e,s,gg)
_(o6M,x7M)
var o8M=_mz(z,'view',['bind:touchmove',95,'class',1,'data-type',2,'style',3],[],e,s,gg)
var f9M=_n('view')
_rz(z,f9M,'class',99,e,s,gg)
_(o8M,f9M)
_(o6M,o8M)
_(b5M,o6M)
_(a2M,b5M)
_(cYM,a2M)
var c0M=_n('view')
_rz(z,c0M,'class',100,e,s,gg)
var hAN=_n('view')
_rz(z,hAN,'class',101,e,s,gg)
var oBN=_oz(z,102,e,s,gg)
_(hAN,oBN)
_(c0M,hAN)
var cCN=_mz(z,'view',['catchtap',103,'class',1,'data-type',2],[],e,s,gg)
var oDN=_n('view')
_rz(z,oDN,'class',106,e,s,gg)
var lEN=_mz(z,'view',['class',107,'style',1],[],e,s,gg)
_(oDN,lEN)
var aFN=_mz(z,'view',['bind:touchmove',109,'class',1,'data-type',2,'style',3],[],e,s,gg)
var tGN=_n('view')
_rz(z,tGN,'class',113,e,s,gg)
_(aFN,tGN)
_(oDN,aFN)
_(cCN,oDN)
_(c0M,cCN)
_(cYM,c0M)
var eHN=_n('view')
_rz(z,eHN,'class',114,e,s,gg)
var bIN=_n('view')
_rz(z,bIN,'class',115,e,s,gg)
var oJN=_oz(z,116,e,s,gg)
_(bIN,oJN)
_(eHN,bIN)
var xKN=_n('view')
_rz(z,xKN,'class',117,e,s,gg)
var oLN=_mz(z,'view',['catchtap',118,'class',1,'data-type',2],[],e,s,gg)
var fMN=_n('view')
_rz(z,fMN,'class',121,e,s,gg)
var cNN=_n('image')
_rz(z,cNN,'src',122,e,s,gg)
_(fMN,cNN)
_(oLN,fMN)
_(xKN,oLN)
var hON=_n('view')
_rz(z,hON,'class',123,e,s,gg)
var oPN=_v()
_(hON,oPN)
var cQN=function(lSN,oRN,aTN,gg){
var eVN=_mz(z,'view',['class',126,'style',1],[],lSN,oRN,gg)
_(aTN,eVN)
return aTN
}
oPN.wxXCkey=2
_2z(z,124,cQN,e,s,gg,oPN,'item','index','index')
_(xKN,hON)
var bWN=_mz(z,'view',['catchtap',128,'class',1,'data-type',2],[],e,s,gg)
var oXN=_n('view')
_rz(z,oXN,'class',131,e,s,gg)
var xYN=_n('image')
_rz(z,xYN,'src',132,e,s,gg)
_(oXN,xYN)
_(bWN,oXN)
_(xKN,bWN)
_(eHN,xKN)
_(cYM,eHN)
var oZN=_mz(z,'view',['catchtap',133,'class',1],[],e,s,gg)
var f1N=_oz(z,135,e,s,gg)
_(oZN,f1N)
_(cYM,oZN)
_(r,cYM)
var a4K=_v()
_(r,a4K)
if(_oz(z,136,e,s,gg)){a4K.wxVkey=1
var c2N=_mz(z,'view',['catch:touchmove',137,'catchtap',1,'class',2],[],e,s,gg)
var h3N=_n('view')
_rz(z,h3N,'class',140,e,s,gg)
var o4N=_n('view')
_rz(z,o4N,'class',141,e,s,gg)
var c5N=_oz(z,142,e,s,gg)
_(o4N,c5N)
_(h3N,o4N)
var o6N=_mz(z,'view',['catchtap',143,'class',1],[],e,s,gg)
var l7N=_oz(z,145,e,s,gg)
_(o6N,l7N)
_(h3N,o6N)
_(c2N,h3N)
_(a4K,c2N)
}
a4K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxml'] = [$gwx16_XC_11, './modules/songrequest/pages/musicdesk/musicdesk.wxml'];else __wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxml'] = $gwx16_XC_11( './modules/songrequest/pages/musicdesk/musicdesk.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxss'] = setCssToHead([".",[1],"wrap{background-color:#fff;box-sizing:border-box;height:100vh;left:0;overflow:hidden;position:absolute;top:0;width:100%;z-index:1}\nwx-image{height:100%;width:100%}\n.",[1],"wrap-bg{height:150vh;left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:150vh;z-index:1}\n.",[1],"wrap-bg-mask{background-color:#000;height:100%;left:0;opacity:.5;position:absolute;top:0;width:100%}\n.",[1],"wrap-content{position:relative;z-index:2}\n.",[1],"current-song{box-sizing:border-box;color:#fff;font-size:",[0,48],";font-weight:700;height:",[0,80],";line-height:",[0,80],";margin-top:",[0,30],";padding:0 ",[0,86],";text-align:center}\n.",[1],"max-song-name{height:",[0,80],";overflow:hidden;position:relative;width:100%}\n.",[1],"current-song-name{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);white-space:nowrap}\n.",[1],"current-song-name.",[1],"scroll-text{-webkit-animation:scrollText 20s linear infinite;animation:scrollText 20s linear infinite;left:0;position:absolute;top:0;white-space:nowrap}\n@-webkit-keyframes scrollText{0%{-webkit-transform:translateX(0);transform:translateX(0)}\n50%{-webkit-transform:translateX(calc(",[0,578]," - 100%));transform:translateX(calc(",[0,578]," - 100%))}\n100%{-webkit-transform:translateX(0);transform:translateX(0)}\n}@keyframes scrollText{0%{-webkit-transform:translateX(0);transform:translateX(0)}\n50%{-webkit-transform:translateX(calc(",[0,578]," - 100%));transform:translateX(calc(",[0,578]," - 100%))}\n100%{-webkit-transform:translateX(0);transform:translateX(0)}\n}.",[1],"next-song{box-sizing:border-box;color:#fff;font-size:",[0,32],";height:",[0,64],";line-height:",[0,64],";opacity:.6;overflow:hidden;padding:0 ",[0,86],";text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"song-center{box-sizing:border-box;padding-top:",[0,76],"}\n.",[1],"song-center-img{border-radius:",[0,12],";height:",[0,516],";margin:0 auto;overflow:hidden;width:",[0,516],"}\n.",[1],"song-lyrics{height:",[0,536],";padding:",[0,100]," 0}\n.",[1],"lyrics-item,.",[1],"song-lyrics{box-sizing:border-box;width:100%}\n.",[1],"lyrics-item{color:#fff;font-size:",[0,40],";height:",[0,144],";line-height:",[0,48],";padding-bottom:",[0,96],";text-align:center}\n.",[1],"song-footer{bottom:0;box-sizing:border-box;height:",[0,425],";left:0;padding:",[0,20]," ",[0,90],";position:absolute;width:100%}\n.",[1],"operate{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"operate-item{width:",[0,88],"}\n.",[1],"operate-img{height:",[0,44],";margin:0 auto ",[0,12],";width:",[0,44],"}\n.",[1],"operate-text{color:#fff;font-size:",[0,28],";opacity:.5;text-align:center}\n.",[1],"control{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,220],";-webkit-justify-content:space-between;justify-content:space-between;padding-top:",[0,60],";width:100%}\n.",[1],"control-left,.",[1],"control-right{background-color:hsla(0,0%,100%,.1);border-radius:",[0,48],";height:",[0,96],";position:relative;width:",[0,96],"}\n.",[1],"hover-btn{opacity:.6}\n.",[1],"control-center{background-color:hsla(0,0%,100%,.1);border-radius:",[0,80],";height:",[0,160],";position:relative;width:",[0,160],"}\n.",[1],"control-img{height:",[0,38],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,38],"}\n.",[1],"control-center .",[1],"control-img{height:",[0,160],";width:",[0,160],"}\n.",[1],"red-text{color:#c73746}\n.",[1],"cadence-content{-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);background:rgba(26,26,26,.8);border-radius:",[0,20]," ",[0,20]," 0 0;bottom:",[0,-600],";box-sizing:border-box;height:",[0,586],";left:0;padding:",[0,36]," ",[0,40],";position:fixed;transition:all .3s ease-in-out;width:100%;z-index:9}\n.",[1],"cadence-content.",[1],"show{bottom:0}\n.",[1],"cadence-title{color:#fff;font-size:",[0,36],";font-weight:700;height:",[0,50],";line-height:",[0,50],";margin-bottom:",[0,70],"}\n.",[1],"accompany,.",[1],"microphone,.",[1],"tone-sandhi{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;padding-bottom:",[0,60],";width:100%}\n.",[1],"microphone{padding-bottom:",[0,50],"}\n.",[1],"tone-sandhi{padding-bottom:0}\n.",[1],"cadence-item-title{color:#fff;font-size:",[0,28],";line-height:",[0,40],";opacity:.6}\n.",[1],"slide-wrap{height:",[0,50],";position:relative;width:",[0,564],"}\n.",[1],"slide-line{background:hsla(0,0%,100%,.4);border-radius:",[0,3],";height:",[0,6],";-webkit-transform:translateY(-50%);transform:translateY(-50%);width:100%}\n.",[1],"slide-box,.",[1],"slide-line{left:0;position:absolute;top:50%}\n.",[1],"slide-box{height:",[0,50],";width:",[0,50],"}\n.",[1],"slide-btn{border-radius:",[0,15],";height:",[0,30],";left:0;position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,30],"}\n.",[1],"redline,.",[1],"slide-btn{background-color:#ea4040}\n.",[1],"redline{border-radius:",[0,3],";height:100%;width:0}\n.",[1],"tone-sandhi-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,60],";-webkit-justify-content:space-between;justify-content:space-between;width:",[0,564],"}\n.",[1],"tone-sandhi-left,.",[1],"tone-sandhi-right{background:hsla(0,0%,100%,.2);border-radius:2px;font-size:0;height:",[0,60],";width:",[0,84],"}\n.",[1],"tone-sandhi-center{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;height:",[0,54],";-webkit-justify-content:space-around;justify-content:space-around;width:",[0,350],"}\n.",[1],"tone-sandhi-item{background:hsla(0,0%,100%,.4);border-radius:",[0,2],";height:",[0,15],";width:",[0,8],"}\n.",[1],"red-bg{background:#ea4040}\n.",[1],"tone-sandhi-img{height:",[0,32],";margin:",[0,14]," auto;width:",[0,32],"}\n.",[1],"cadence-footer{border-top:",[0,2]," solid hsla(0,0%,100%,.1);bottom:0;box-sizing:border-box;color:#fff;font-size:",[0,36],";height:",[0,130],";line-height:",[0,50],";padding-top:",[0,34],";text-align:center;width:100%}\n.",[1],"cadence-footer,.",[1],"mask{left:0;position:absolute}\n.",[1],"mask{height:100vh;top:0;width:100vw;z-index:11}\n.",[1],"not-song{background-color:#f9fafb;border-radius:12px;box-sizing:border-box;color:#000;height:",[0,320],";left:50%;padding:",[0,60]," 0;position:fixed;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,640],";z-index:11}\n.",[1],"not-song-title{font-size:",[0,36],";margin-bottom:",[0,64],";text-align:center}\n.",[1],"not-song-btn{background:#ee0909;border-radius:20px;color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin:0 auto;text-align:center;width:",[0,360],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/musicdesk/musicdesk.wxss:1:132)",{path:"./modules/songrequest/pages/musicdesk/musicdesk.wxss"});
}$gwx16_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_12 || [];
function gz$gwx16_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'搜索'])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([3,'nav-wrap'])
Z([3,'nav-rea'])
Z([3,'home-content'])
Z([3,'home-box'])
Z([3,'home-wrap'])
Z([3,'icon-search'])
Z([3,'icon'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/search.png'])
Z([3,'userNameInput'])
Z([3,'home-search'])
Z([1,true])
Z([3,'searchMsg'])
Z([3,'输入全拼或者字母缩写'])
Z([[7],[3,'placeholderStyle']])
Z([[7],[3,'inputValue']])
Z([3,'cancel'])
Z(z[23])
Z([3,'取消'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'network']]],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'network']]]],[[6],[[7],[3,'searchList']],[3,'length']]]])
Z([[2,'!'],[[7],[3,'searchValue']]])
Z([3,'hot-content'])
Z([3,'hot-scroll'])
Z([3,'hot-tit'])
Z([3,'热门'])
Z([[7],[3,'singers']])
Z([3,'hot-list'])
Z(z[30])
Z([3,'大家都在唱'])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]]])
Z([3,'empty-song'])
Z([3,'empty-img'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,'搜不到相关内容'])
Z([3,'search-list'])
Z([[6],[[7],[3,'searchSingers']],[3,'length']])
Z([3,'search-singer'])
Z([[7],[3,'searchSingers']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,4]])
Z([3,'handleSingerTap'])
Z([3,'search-singer-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'item-img'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'item-name'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'song-title'])
Z([3,'伴奏'])
Z([[7],[3,'searchList']])
Z([3,'syncSongList'])
Z([[2,'!'],[[7],[3,'network']]])
Z([3,'network'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_12=true;
var x=['./modules/songrequest/pages/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_12_1()
var e0N=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,e0N)
var bAO=_mz(z,'view',['bind:touchstart',4,'class',1,'style',2],[],e,s,gg)
var oBO=_n('view')
_rz(z,oBO,'class',7,e,s,gg)
_(bAO,oBO)
_(r,bAO)
var xCO=_n('view')
_rz(z,xCO,'class',8,e,s,gg)
var oDO=_n('view')
_rz(z,oDO,'class',9,e,s,gg)
_(xCO,oDO)
_(r,xCO)
var fEO=_n('view')
_rz(z,fEO,'class',10,e,s,gg)
var cFO=_n('view')
_rz(z,cFO,'class',11,e,s,gg)
var hGO=_n('view')
_rz(z,hGO,'class',12,e,s,gg)
var oHO=_n('view')
_rz(z,oHO,'class',13,e,s,gg)
var cIO=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(oHO,cIO)
_(hGO,oHO)
var oJO=_mz(z,'input',['bindinput',16,'class',1,'focus',2,'name',3,'placeholder',4,'placeholderStyle',5,'value',6],[],e,s,gg)
_(hGO,oJO)
_(cFO,hGO)
var lKO=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
var aLO=_oz(z,25,e,s,gg)
_(lKO,aLO)
_(cFO,lKO)
_(fEO,cFO)
_(r,fEO)
var t9N=_v()
_(r,t9N)
if(_oz(z,26,e,s,gg)){t9N.wxVkey=1
var tMO=_n('view')
var eNO=_v()
_(tMO,eNO)
if(_oz(z,27,e,s,gg)){eNO.wxVkey=1
var bOO=_n('view')
_rz(z,bOO,'class',28,e,s,gg)
var oPO=_n('view')
_rz(z,oPO,'class',29,e,s,gg)
var xQO=_n('view')
_rz(z,xQO,'class',30,e,s,gg)
var oRO=_n('p')
var fSO=_oz(z,31,e,s,gg)
_(oRO,fSO)
_(xQO,oRO)
_(oPO,xQO)
var cTO=_n('scrollbanner')
_rz(z,cTO,'singers',32,e,s,gg)
_(oPO,cTO)
_(bOO,oPO)
var hUO=_n('view')
_rz(z,hUO,'class',33,e,s,gg)
var oVO=_n('view')
_rz(z,oVO,'class',34,e,s,gg)
var cWO=_n('p')
var oXO=_oz(z,35,e,s,gg)
_(cWO,oXO)
_(oVO,cWO)
_(hUO,oVO)
var lYO=_mz(z,'songlist',['bind:uploadList',36,'songs',1],[],e,s,gg)
_(hUO,lYO)
_(bOO,hUO)
_(eNO,bOO)
}
else if(_oz(z,38,e,s,gg)){eNO.wxVkey=2
var aZO=_n('view')
_rz(z,aZO,'class',39,e,s,gg)
var t1O=_n('view')
var e2O=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(t1O,e2O)
_(aZO,t1O)
var b3O=_n('view')
_rz(z,b3O,'class',42,e,s,gg)
var o4O=_oz(z,43,e,s,gg)
_(b3O,o4O)
_(aZO,b3O)
_(eNO,aZO)
}
else{eNO.wxVkey=3
var x5O=_n('view')
_rz(z,x5O,'class',44,e,s,gg)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,45,e,s,gg)){o6O.wxVkey=1
var f7O=_n('view')
_rz(z,f7O,'class',46,e,s,gg)
var c8O=_v()
_(f7O,c8O)
var h9O=function(cAP,o0O,oBP,gg){
var aDP=_v()
_(oBP,aDP)
if(_oz(z,49,cAP,o0O,gg)){aDP.wxVkey=1
var tEP=_mz(z,'view',['catchtap',50,'class',1,'data-id',2],[],cAP,o0O,gg)
var eFP=_n('view')
_rz(z,eFP,'class',53,cAP,o0O,gg)
var bGP=_n('image')
_rz(z,bGP,'src',54,cAP,o0O,gg)
_(eFP,bGP)
_(tEP,eFP)
var oHP=_n('view')
_rz(z,oHP,'class',55,cAP,o0O,gg)
var xIP=_oz(z,56,cAP,o0O,gg)
_(oHP,xIP)
_(tEP,oHP)
_(aDP,tEP)
}
aDP.wxXCkey=1
return oBP
}
c8O.wxXCkey=2
_2z(z,47,h9O,e,s,gg,c8O,'item','index','index')
_(o6O,f7O)
}
var oJP=_n('view')
_rz(z,oJP,'class',57,e,s,gg)
var fKP=_oz(z,58,e,s,gg)
_(oJP,fKP)
_(x5O,oJP)
var cLP=_n('songlist')
_rz(z,cLP,'songs',59,e,s,gg)
_(x5O,cLP)
o6O.wxXCkey=1
_(eNO,x5O)
}
var hMP=_n('note')
_rz(z,hMP,'bind:syncSongList',60,e,s,gg)
_(tMO,hMP)
eNO.wxXCkey=1
eNO.wxXCkey=3
eNO.wxXCkey=3
_(t9N,tMO)
}
else if(_oz(z,61,e,s,gg)){t9N.wxVkey=2
var oNP=_n('view')
_rz(z,oNP,'class',62,e,s,gg)
var cOP=_n('network')
_(oNP,cOP)
_(t9N,oNP)
}
t9N.wxXCkey=1
t9N.wxXCkey=3
t9N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/search/search.wxml'] = [$gwx16_XC_12, './modules/songrequest/pages/search/search.wxml'];else __wxAppCode__['modules/songrequest/pages/search/search.wxml'] = $gwx16_XC_12( './modules/songrequest/pages/search/search.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/search/search.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"fixed-rea,.",[1],"nav-rea,.",[1],"nav-wrap{height:",[0,390],";left:0;position:absolute;top:0;width:100%}\n.",[1],"nav-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"home-content{height:auto;position:relative;width:100%;z-index:50}\n.",[1],"home-box{height:",[0,72],";position:relative;width:100%;z-index:50}\n.",[1],"home-box,.",[1],"home-wrap{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"home-wrap{background:#fff;border-radius:",[0,52],";box-sizing:border-box;-webkit-justify-content:center;justify-content:center;margin:0 ",[0,32]," 0 ",[0,40],";padding:0 ",[0,38],";width:",[0,582],"}\n.",[1],"cancel{width:",[0,100],"}\n.",[1],"home-search{background:#fff;height:",[0,72],";width:",[0,600],"}\n.",[1],"icon-search{margin-right:",[0,22],"}\n.",[1],"icon,.",[1],"icon-search{height:",[0,44],";width:",[0,44],"}\n.",[1],"hot-scroll{margin-top:",[0,48],"}\n.",[1],"hot-tit{color:#000;font-size:",[0,36],";font-weight:700;margin-left:",[0,40],";padding-bottom:",[0,30],";position:relative}\n.",[1],"hot-list{box-sizing:border-box;padding-top:",[0,72],"}\n.",[1],"search-list{position:relative}\n.",[1],"search-singer{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;padding:",[0,48]," ",[0,42]," 0}\n.",[1],"search-singer-item{margin-right:",[0,62],";width:",[0,120],"}\n.",[1],"search-singer-item:nth-of-type(4){margin-right:0}\n.",[1],"item-img{border-radius:",[0,60],";height:",[0,120],";margin:0 auto;overflow:hidden;width:",[0,120],"}\n.",[1],"item-img wx-image{height:100%;width:100%}\n.",[1],"item-name{font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],";margin-left:",[0,-20],";margin-top:",[0,30],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap;width:",[0,160],"}\n.",[1],"song-title{font-size:",[0,36],";font-weight:700;line-height:",[0,50],";margin-top:",[0,34],";padding-left:",[0,44],"}\n.",[1],"empty-song{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding-top:",[0,200],";position:relative}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";height:",[0,40],";line-height:",[0,40],";margin:",[0,48]," 0}\n.",[1],"empty-img{display:block;height:",[0,402],";width:",[0,402],"}\n.",[1],"network{height:",[0,500],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/search/search.wxss:1:1506)",{path:"./modules/songrequest/pages/search/search.wxss"});
}$gwx16_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_13 || [];
function gz$gwx16_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([[7],[3,'networkSongStauts']])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([3,'fixed-rea'])
Z([3,'fixed-img'])
Z([[6],[[7],[3,'singerInfo']],[3,'singerUrl']])
Z([3,'fix-msg'])
Z([3,'fixed-name'])
Z([a,[3,' '],[[6],[[7],[3,'singerInfo']],[3,'singerName']],[3,' ']])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'song-list'])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z([[7],[3,'getSingerSongStatus']])
Z([3,'empty-wrap'])
Z([3,'empty-img'])
Z([3,'widthFix'])
Z([3,'https://static.img.tai.qq.com/mp/songrequest/empty.png'])
Z([3,'empty-letter'])
Z([3,'该歌手暂无歌曲'])
Z([3,'handelSong'])
Z([3,'empty-button'])
Z([3,'继续点歌'])
Z([3,'network'])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_13=true;
var x=['./modules/songrequest/pages/singerdetail/singerdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_13_1()
var aRP=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1],[],e,s,gg)
_(r,aRP)
var lQP=_v()
_(r,lQP)
if(_oz(z,3,e,s,gg)){lQP.wxVkey=1
var eTP=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var bUP=_n('view')
_rz(z,bUP,'class',6,e,s,gg)
var oVP=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(bUP,oVP)
_(eTP,bUP)
var xWP=_n('view')
_rz(z,xWP,'class',9,e,s,gg)
var oXP=_n('view')
_rz(z,oXP,'class',10,e,s,gg)
var fYP=_oz(z,11,e,s,gg)
_(oXP,fYP)
_(xWP,oXP)
_(eTP,xWP)
_(lQP,eTP)
var tSP=_v()
_(lQP,tSP)
if(_oz(z,12,e,s,gg)){tSP.wxVkey=1
var cZP=_n('view')
_rz(z,cZP,'class',13,e,s,gg)
var h1P=_mz(z,'songlist',['bind:uploadList',14,'songs',1],[],e,s,gg)
_(cZP,h1P)
_(tSP,cZP)
}
else if(_oz(z,16,e,s,gg)){tSP.wxVkey=2
var o2P=_n('view')
_rz(z,o2P,'class',17,e,s,gg)
var c3P=_n('view')
_rz(z,c3P,'class',18,e,s,gg)
var o4P=_mz(z,'image',['mode',19,'src',1],[],e,s,gg)
_(c3P,o4P)
_(o2P,c3P)
var l5P=_n('view')
_rz(z,l5P,'class',21,e,s,gg)
var a6P=_oz(z,22,e,s,gg)
_(l5P,a6P)
_(o2P,l5P)
var t7P=_mz(z,'view',['catchtap',23,'class',1],[],e,s,gg)
var e8P=_oz(z,25,e,s,gg)
_(t7P,e8P)
_(o2P,t7P)
_(tSP,o2P)
}
tSP.wxXCkey=1
tSP.wxXCkey=3
}
else{lQP.wxVkey=2
var b9P=_n('view')
_rz(z,b9P,'class',26,e,s,gg)
var o0P=_n('network')
_(b9P,o0P)
_(lQP,b9P)
}
var xAQ=_n('note')
_rz(z,xAQ,'bind:syncSongList',27,e,s,gg)
_(r,xAQ)
lQP.wxXCkey=1
lQP.wxXCkey=3
lQP.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = [$gwx16_XC_13, './modules/songrequest/pages/singerdetail/singerdetail.wxml'];else __wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxml'] = $gwx16_XC_13( './modules/songrequest/pages/singerdetail/singerdetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/singerdetail/singerdetail.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"nav-fixed{background:#fff;border-radius:0 0 ",[0,30]," ",[0,30],";height:",[0,540],";overflow:hidden;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea,.",[1],"nav-fixed{left:0;position:absolute}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0));top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"fixed-img,.",[1],"fixed-rea{height:",[0,750],";width:",[0,750],"}\n.",[1],"fix-msg{bottom:0;box-sizing:border-box;color:#fff;left:0;padding:0 0 ",[0,48]," ",[0,44],";position:absolute;width:100%;z-index:91}\n.",[1],"fixed-name{font-size:",[0,56],"}\n.",[1],"fixed-fans{color:#fff;font-size:",[0,28],";opacity:.8}\n.",[1],"song-list{box-sizing:border-box;padding-top:",[0,404],"}\n.",[1],"network{height:100vh;left:0;position:absolute;top:0;width:100%}\n.",[1],"empty-wrap{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"empty-img{height:",[0,402],";width:",[0,402],"}\n.",[1],"empty-letter{color:#aeaeae;font-size:",[0,28],";line-height:",[0,40],";margin-top:",[0,20],";text-align:center}\n.",[1],"empty-button{background-color:#ee0909;border-radius:",[0,40],";color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin:",[0,48]," auto 0;text-align:center;width:",[0,360],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/singerdetail/singerdetail.wxss:1:1)",{path:"./modules/songrequest/pages/singerdetail/singerdetail.wxss"});
}