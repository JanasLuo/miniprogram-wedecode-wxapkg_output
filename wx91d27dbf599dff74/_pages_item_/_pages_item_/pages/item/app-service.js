var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/item/components/app-launch-bar/app-launch-bar',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/app-launch/app-launch',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/banner-atmosphere/banner-atmosphere',{"component":true,"usingComponents":{"banner-atmosphere-pg":"../banner-atmosphere-pg/banner-atmosphere-pg"}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/banner/banner',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/comment-item/comment-item',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/comment-page/comment-page',{"component":true,"usingComponents":{"comment-item":"../comment-item/comment-item"}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/dialog/dialog',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/discount-layer/discount-layer',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/family-list/family-list',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/focus-slide/focus-slide',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/guess-you-like/guess-you-like',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/offline-store/offline-store',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/recommend-daojia/recommend-daojia',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/return-app/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/return-wxapp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/components/trace-video/trace-video',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/item/detail/detail',{"navigationBarTitleText":"商品详情","usingComponents":{"focus-slide":"../components/focus-slide/focus-slide","banner-atmosphere":"../components/banner-atmosphere/banner-atmosphere","banner-atmosphere-pg":"../components/banner-atmosphere-pg/banner-atmosphere-pg","banner":"../components/banner/banner","discount-layer":"../components/discount-layer/discount-layer","trace-video":"../components/trace-video/trace-video","offline-store":"../components/offline-store/offline-store","guess-you-like":"../components/guess-you-like/guess-you-like","comment-page":"../components/comment-page/comment-page","recommend-daojia":"../components/recommend-daojia/recommend-daojia","family-list":"../components/family-list/family-list","app-launch":"../components/app-launch/app-launch","app-launch-bar":"../components/app-launch-bar/app-launch-bar","return-wxapp":"../components/return-wxapp/index","return-app":"../components/return-app/index","dialog":"../components/dialog/dialog","nav-bar":"/components/nav-bar/nav-bar","search-bar":"/components/search-bar/index","recommend":"/pages/taro/components/jd-recommend/index","launch-jdapp":"/pages/common-components/launch-jdapp/index","login-layer":"/pages/common-components/login-layer/login-layer","subscribe-guider":"/pages/common-components/subscribe-guider/index","little-horn":"/pages/common-components/little-horn/little-horn"},"componentPlaceholder":{"recommend":"view","little-horn":"view","launch-jdapp":"view","login-layer":"view","subscribe-guider":"view"},"navigationStyle":"custom","__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/item/detail/detail",["common/modal/modal","common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25 || [];
__WXML_GLOBAL__.ops_set.$gwx25=z;
__WXML_GLOBAL__.ops_init.$gwx25=true;
var nv_require=function(){var nnm={"m_./pages/item/components/discount-layer/discount-layer.wxml:couponTime":np_18,"m_./pages/item/components/discount-layer/discount-layer.wxml:filterBySortId":np_19,"m_./pages/item/components/discount-layer/discount-layer.wxml:giftClass":np_14,"m_./pages/item/components/discount-layer/discount-layer.wxml:giftCount":np_15,"m_./pages/item/components/discount-layer/discount-layer.wxml:replacePrice":np_16,"m_./pages/item/components/discount-layer/discount-layer.wxml:split":np_17,"p_./pages/item/common/js/wxs/action-type.wxs":np_0,"p_./pages/item/common/js/wxs/get-coupon-type.wxs":np_1,"p_./pages/item/common/js/wxs/get-img.wxs":np_2,"p_./pages/item/common/js/wxs/is-bad-price.wxs":np_3,"p_./pages/item/common/js/wxs/set-activity-rd.wxs":np_4,"p_./pages/item/common/js/wxs/set-floor-class.wxs":np_5,"p_./pages/item/common/js/wxs/set-image-style.wxs":np_6,"p_./pages/item/common/js/wxs/set-price-mark.wxs":np_7,"p_./pages/item/common/js/wxs/set-price.wxs":np_8,"p_./pages/item/common/js/wxs/set-style-by-right-icon.wxs":np_9,"p_./pages/item/common/js/wxs/slice-arr.wxs":np_10,"p_./pages/item/common/js/wxs/sort-arr.wxs":np_11,"p_./pages/item/common/js/wxs/split-text.wxs":np_12,"p_./pages/item/common/js/wxs/util.wxs":np_13,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/item/common/js/wxs/action-type.wxs'] = nv_require("p_./pages/item/common/js/wxs/action-type.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_action){var nv_map = ({"nv_addcart":"onAddToCart","nv_ecard":"onAddToCart","nv_buy":"onGotoBuy","nv_yuyue_buy_a":"onGotoBuy","nv_yuyue_buy_b":"onGotoBuy","nv_jx_buy":"onGotoBuy","nv_jx_tuan":"onStartTuan","nv_qptest_tuan":"onStartTuan","nv_newer_single":"onStartTuan","nv_jx_yinliu":"onHandleKlDownload","nv_wtuan_invite":"onWtuanInvite","nv_wtuan_join":"onJoinTuan","nv_virtual_tuan":"onJoinTuan","nv_friend_tuan":"onJoinTuan","nv_yuyue":"onSubscribe","nv_yuyue_addr":"onSubscribeAddr","nv_dingjin":"onBook","nv_yushou_qk":"onBook","nv_goto_jdhealth":"onGotoJdhealth","nv_loc_choose":"onChooseShop","nv_subscribe_car":"onSubscribeCar","nv_look_like":"onLookLike","nv_arrival":"onArrivalNotice","nv_plus":"onPlusZxGouOpenPlus","nv_photo_chongyin":"onGotoChongyin","nv_customize":"onGotoCustom","nv_regularbuy":"onRegularBuy","nv_live_miaosha":"onLiveSeckill","nv_prepay_charges":"onPrepay_charges","nv_prepay_traffc":"onPrepay_traffc",});return(nv_map[((nt_0=(nv_action),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/get-coupon-type.wxs'] = nv_require("p_./pages/item/common/js/wxs/get-coupon-type.wxs");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_opt){nv_opt = nv_opt || ({});var nv_isPingouXcx = nv_opt.nv_isPingouXcx;var nv_item = nv_opt.nv_item;var nv_labelTxt = nv_item.nv_labelTxt;var nv_couponType = nv_item.nv_couponType;var nv_couponKind = nv_item.nv_couponKind;var nv_couponTypeLabel = nv_item.nv_couponTypeLabel;var nv_type = nv_opt.nv_type;var nv_couponTypeClassMap = ['bg_jing','bg_dong','bg_yun'];var nv_nameMap = ['京券','东券','运费券'];if (nv_type == 1){return(nv_couponTypeClassMap[((nt_0=(nv_couponType),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] + (nv_item.nv_jSubsidy ? ' bg_jt':''))} else if (nv_type == 2){if (nv_couponTypeLabel)return(nv_couponTypeLabel);;if (nv_isPingouXcx && nv_item.nv_jSubsidy)return('头号京贴');;if (nv_labelTxt == 211 || nv_labelTxt == 212)return('京享礼金券');;if (nv_couponKind === 2 || nv_couponKind === 3)return('店铺' + nv_nameMap[((nt_1=(nv_couponType),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]);;return(nv_nameMap[((nt_2=(nv_couponType),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))])}});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/get-img.wxs'] = nv_require("p_./pages/item/common/js/wxs/get-img.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_url,nv_width,nv_height){if (!nv_url)return('');;if (nv_url.nv_indexOf('data:image') === 0 && nv_url.nv_indexOf('base64') != -1){return(nv_url)};if (nv_width){if (!nv_height)nv_height = nv_width;;var nv_imgSizeExp = nv_getRegExp('(.*\x5c/)(?:s\x5cd+x\x5cd+_)?(jfs\x5c/.*)');nv_regArr = nv_imgSizeExp.nv_exec(nv_url) || [];if (nv_regArr.nv_length > 1)nv_url = nv_regArr[(1)] + 's' + nv_width + 'x' + nv_height + '_' + nv_regArr[(2)];};return(nv_url.nv_replace('http:','https:'))});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/is-bad-price.wxs'] = nv_require("p_./pages/item/common/js/wxs/is-bad-price.wxs");
function np_3(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price){if (typeof nv_price == 'string'){nv_price = nv_price.nv_replace(nv_getRegExp('^¥'),'')};var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice) || nv_fPrice < 0)return(true);;return(false)});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/set-activity-rd.wxs'] = nv_require("p_./pages/item/common/js/wxs/set-activity-rd.wxs");
function np_4(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_activityData){if (!nv_activityData)return('');;var nv_ext = nv_activityData.nv_ext || ({});if (nv_activityData.nv_type == 2){var nv_CLICK_NEW_SSCARD_UPOPEN = ({'nv_1':'7418.18.18','nv_6':'7418.18.22','nv_8':'7418.18.26','nv_13':'7418.18.30',});var nv_CLICK_NEW_SSCARD_OPENED = ({'nv_1':'7418.18.20','nv_6':'7418.18.24','nv_8':'7418.18.28','nv_13':'7418.18.32',});var nv_type = nv_ext.nv_hitType;var nv_ptags = nv_ext.nv_cardOpen == 1 ? nv_CLICK_NEW_SSCARD_OPENED:nv_CLICK_NEW_SSCARD_UPOPEN;return(nv_ptags[((nt_0=(nv_type),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))])} else if (nv_activityData.nv_type == 3){return('7418.18.35')};return('')});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/set-floor-class.wxs'] = nv_require("p_./pages/item/common/js/wxs/set-floor-class.wxs");
function np_5(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_fStyle,nv_fId,nv_wxappType){var nv_classStr = 'floor';if (nv_fStyle == 1){nv_classStr += ' xlist_group radius'} else if (nv_fStyle == 2){nv_classStr += ' xlist_group radius_top'} else if (nv_fStyle == 3){nv_classStr += ' radius_bottom'} else if (nv_fStyle == 4){nv_classStr += ' common_padding_bottom'} else if (nv_fStyle == 5){nv_classStr += ' radius_bottom common_padding_bottom'} else if (nv_fStyle == 6){nv_classStr += ' common_padding_bottom border_bottom_first'} else if (nv_fStyle == 7){nv_classStr += ' border_bottom_first'};var nv_borderTopFloors = ' fSpecialActivity fAddress fFreight fLdp fLocShopSelect fTax ';if (~nv_borderTopFloors.nv_indexOf(' ' + nv_fId + ' ')){nv_classStr += ' border_address'};var nv_marginTopFloors = ' fAsk ';if (~nv_marginTopFloors.nv_indexOf(' ' + nv_fId + ' ')){if (nv_wxappType == 1){nv_classStr += ' small_top'} else {nv_classStr += ' no_top border_top'}};var nv_borderToplineFloors = ' fDualPriceGuide ';if (~nv_borderToplineFloors.nv_indexOf(' ' + nv_fId + ' ')){nv_classStr += ' border_topline'};var nv_overflowUnsetFloors = ' fMainImage fCentral ';if (~nv_overflowUnsetFloors.nv_indexOf(' ' + nv_fId + ' ')){nv_classStr += ' overflow_unset'};var nv_specialNoneFloors = ' fCentral ';if (~nv_specialNoneFloors.nv_indexOf(' ' + nv_fId + ' ')){nv_classStr += ' special_padding_bottom'};return(nv_classStr)});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/set-image-style.wxs'] = nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_imgUrl,nv_opt){nv_opt = nv_opt || ({});var nv_usePx = nv_opt.nv_usePx;var nv_widthFixed = nv_opt.nv_width;var nv_heightFixed = nv_opt.nv_height;var nv_width = '';var nv_height = '';var nv_style = '';var nv_jfsImgExp = nv_getRegExp('jfs/');var nv_itemImgExp = nv_getRegExp('com/n\x5cd{1,2}/');var nv_jfsImg = nv_jfsImgExp.nv_test(nv_imgUrl);var nv_itemImg = nv_itemImgExp.nv_test(nv_imgUrl);var nv_imgSizeExp = '';var nv_regArr = [];if (nv_jfsImg){nv_imgSizeExp = nv_getRegExp('/s(\x5cd{1,3})x(\x5cd{1,3})_jfs/');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []} else if (nv_itemImg){nv_imgSizeExp = nv_getRegExp('com/n\x5cd{1,2}/s(\x5cd{1,3})x(\x5cd{1,3})');nv_regArr = nv_imgSizeExp.nv_exec(nv_imgUrl) || []};if (nv_regArr.nv_length > 2){nv_width = nv_regArr[(1)] || '';nv_height = nv_regArr[(2)] || '';if (nv_widthFixed && nv_heightFixed){nv_width = nv_widthFixed;nv_height = nv_heightFixed} else if (nv_widthFixed){nv_height = nv_widthFixed / nv_width * nv_height;nv_width = nv_widthFixed} else if (nv_heightFixed){nv_width = nv_heightFixed / nv_height * nv_width;nv_height = nv_heightFixed};if (nv_width && nv_height){var nv_unit = 'rpx';if (nv_usePx){nv_unit = 'px';nv_width = nv_width * 1 / 2;nv_height = nv_height * 1 / 2};nv_width += nv_unit;nv_height += nv_unit;nv_style = 'width:' + nv_width + ';height:' + nv_height + ';'}};return(nv_style)});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/set-price-mark.wxs'] = nv_require("p_./pages/item/common/js/wxs/set-price-mark.wxs");
function np_7(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_priceStr){var nv_markExp = nv_getRegExp('^¥((\x5cd|\x5c.)+)');var nv_mark = '';var nv_price = nv_priceStr;if (nv_markExp.nv_test(nv_priceStr)){nv_mark = '¥';var nv_regArr = nv_markExp.nv_exec(nv_priceStr) || [];nv_price = nv_regArr[(1)]};return(({nv_mark:nv_mark,nv_price:nv_price,}))});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/set-price.wxs'] = nv_require("p_./pages/item/common/js/wxs/set-price.wxs");
function np_8(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_price,nv_decimalPlaces,nv_delZero){if (nv_delZero){return(({nv_int:nv_price.nv_split('.')[(0)],nv_decimal:nv_price.nv_split('.')[(1)],}))};var nv_fPrice = nv_parseFloat(nv_price);if (nv_isNaN(nv_fPrice)){return(({nv_whole:nv_price,nv_int:nv_price,nv_decimal:'',}))};if (typeof nv_decimalPlaces == 'undefined'){nv_decimalPlaces = 2};var nv_sPrice = nv_fPrice.nv_toFixed(nv_decimalPlaces);var nv_aPrice = nv_sPrice.nv_split('.');return(({nv_whole:nv_sPrice,nv_int:nv_aPrice[(0)],nv_decimal:nv_aPrice[(1)] || '',nv_float:nv_fPrice,}))});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/set-style-by-right-icon.wxs'] = nv_require("p_./pages/item/common/js/wxs/set-style-by-right-icon.wxs");
function np_9(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_iconUrl,nv_type){var nv_iconWidth = '0';if (nv_iconUrl){var nv_imgSizeExp = nv_getRegExp('s(\x5cd{1,3})x(\x5cd{1,3})');nv_regArr = nv_imgSizeExp.nv_exec(nv_iconUrl) || [];if (nv_regArr.nv_length > 1){nv_iconWidth = (nv_regArr[(1)] || '0') * 1 + 10}};return(nv_type == 1 ? 'width: calc(100% - ' + nv_iconWidth + 'rpx)':'right: ' + nv_iconWidth + 'rpx')});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/slice-arr.wxs'] = nv_require("p_./pages/item/common/js/wxs/slice-arr.wxs");
function np_10(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_arr,nv_start,nv_end){return(nv_arr.nv_slice(nv_start,nv_end))});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/sort-arr.wxs'] = nv_require("p_./pages/item/common/js/wxs/sort-arr.wxs");
function np_11(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_arr,nv_sortProp,nv_reverse){return(nv_arr.nv_sort((function (nv_a,nv_b){if (nv_reverse){if (nv_sortProp)return(nv_b[((nt_0=(nv_sortProp),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] - nv_a[((nt_1=(nv_sortProp),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))]);;return(nv_b - nv_a)};if (nv_sortProp)return(nv_a[((nt_2=(nv_sortProp),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] - nv_b[((nt_3=(nv_sortProp),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))]);;return(nv_a - nv_b)})))});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/split-text.wxs'] = nv_require("p_./pages/item/common/js/wxs/split-text.wxs");
function np_12(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_text,nv_separator){var nv_res = '';if (nv_text){nv_res = nv_text.nv_split(nv_separator).nv_join('\n' + nv_separator)};return(nv_res)});return nv_module.nv_exports;}

f_['./pages/item/common/js/wxs/util.wxs'] = nv_require("p_./pages/item/common/js/wxs/util.wxs");
function np_13(){var nv_module={nv_exports:{}};function nv_formatAuthorInfo(nv_authors){if (nv_authors.nv_constructor === 'Array'){if (nv_authors.nv_length > 3){nv_authors[(2)] += '...'};return(nv_authors.nv_slice(0,3))};return([])};function nv_formatTransfer(nv_transfer){return(nv_transfer.nv_replace('，等','').nv_replace(' 译',''))};nv_module.nv_exports = ({nv_formatAuthorInfo:nv_formatAuthorInfo,nv_formatTransfer:nv_formatTransfer,});return nv_module.nv_exports;}

f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']={};
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setPrice'] =f_['./pages/item/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-price.wxs");
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setPrice']();
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setPriceMark'] =f_['./pages/item/common/js/wxs/set-price-mark.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-price-mark.wxs");
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setPriceMark']();
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setImageStyle'] =f_['./pages/item/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setImageStyle']();
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['isBadPrice'] =f_['./pages/item/common/js/wxs/is-bad-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/is-bad-price.wxs");
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['isBadPrice']();
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['imgStyle'] =f_['./pages/item/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['imgStyle']();
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setStyleByRightIcon'] =f_['./pages/item/common/js/wxs/set-style-by-right-icon.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-style-by-right-icon.wxs");
f_['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml']['setStyleByRightIcon']();

f_['./pages/item/components/banner/banner.wxml']={};
f_['./pages/item/components/banner/banner.wxml']['setPriceMark'] =f_['./pages/item/common/js/wxs/set-price-mark.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-price-mark.wxs");
f_['./pages/item/components/banner/banner.wxml']['setPriceMark']();
f_['./pages/item/components/banner/banner.wxml']['isBadPrice'] =f_['./pages/item/common/js/wxs/is-bad-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/is-bad-price.wxs");
f_['./pages/item/components/banner/banner.wxml']['isBadPrice']();
f_['./pages/item/components/banner/banner.wxml']['imgStyle'] =f_['./pages/item/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
f_['./pages/item/components/banner/banner.wxml']['imgStyle']();

f_['./pages/item/components/discount-layer/discount-layer.wxml']={};
f_['./pages/item/components/discount-layer/discount-layer.wxml']['getCouponType'] =f_['./pages/item/common/js/wxs/get-coupon-type.wxs'] || nv_require("p_./pages/item/common/js/wxs/get-coupon-type.wxs");
f_['./pages/item/components/discount-layer/discount-layer.wxml']['getCouponType']();
f_['./pages/item/components/discount-layer/discount-layer.wxml']['imgStyle'] =f_['./pages/item/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
f_['./pages/item/components/discount-layer/discount-layer.wxml']['imgStyle']();
f_['./pages/item/components/discount-layer/discount-layer.wxml']['setPrice'] =f_['./pages/item/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-price.wxs");
f_['./pages/item/components/discount-layer/discount-layer.wxml']['setPrice']();
f_['./pages/item/components/discount-layer/discount-layer.wxml']['giftClass'] =nv_require("m_./pages/item/components/discount-layer/discount-layer.wxml:giftClass");
function np_14(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_item){if (!nv_item)return('gift-red');;if (nv_item.nv_type === '80')return('gift-plus');;if (nv_item.nv_type === '82')return('gift-fans');;return('gift-red')});return nv_module.nv_exports;}
f_['./pages/item/components/discount-layer/discount-layer.wxml']['giftCount'] =nv_require("m_./pages/item/components/discount-layer/discount-layer.wxml:giftCount");
function np_15(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_item,nv_isShopFav){var nv_count = 0;if (nv_item.nv_subTips && nv_item.nv_subTips.nv_length > 0){for(var nv_i = 0;nv_i < nv_item.nv_subTips.nv_length;nv_i++){if (nv_item.nv_subTips[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_infos && nv_item.nv_subTips[((nt_1=(nv_i),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_infos.nv_length > 1){nv_count += nv_parseInt(nv_item.nv_subTips[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_infos[(1)])}}};return(nv_count)});return nv_module.nv_exports;}
f_['./pages/item/components/discount-layer/discount-layer.wxml']['replacePrice'] =nv_require("m_./pages/item/components/discount-layer/discount-layer.wxml:replacePrice");
function np_16(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_val){if (nv_val){if (typeof nv_val === 'string'){return(nv_val.nv_replace(".","") || nv_val)};return(nv_val.nv_toString().nv_replace(".","") || nv_val)};return('')});return nv_module.nv_exports;}
f_['./pages/item/components/discount-layer/discount-layer.wxml']['split'] =nv_require("m_./pages/item/components/discount-layer/discount-layer.wxml:split");
function np_17(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_val){if (nv_val){if (typeof nv_val === 'string'){return(nv_val.nv_split(".") || '')};return(nv_val.nv_toString().nv_split(".") || '')};return('')});return nv_module.nv_exports;}
f_['./pages/item/components/discount-layer/discount-layer.wxml']['couponTime'] =nv_require("m_./pages/item/components/discount-layer/discount-layer.wxml:couponTime");
function np_18(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_timeStr){var nv_timeArr = nv_timeStr.nv_split('-');return(nv_timeArr)});return nv_module.nv_exports;}
f_['./pages/item/components/discount-layer/discount-layer.wxml']['filterBySortId'] =nv_require("m_./pages/item/components/discount-layer/discount-layer.wxml:filterBySortId");
function np_19(){var nv_module={nv_exports:{}};nv_module.nv_exports = (function (nv_arr,nv_base,nv_type){if (!nv_arr)return([]);;if (nv_type == 1){return(nv_arr.nv_filter((function (nv_item){return(nv_item.nv_sortId > nv_base)})))} else {return(nv_arr.nv_filter((function (nv_item){return(nv_item.nv_sortId <= nv_base)})))}});return nv_module.nv_exports;}

f_['./pages/item/components/focus-slide/focus-slide.wxml']={};
f_['./pages/item/components/focus-slide/focus-slide.wxml']['setImageStyle'] =f_['./pages/item/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
f_['./pages/item/components/focus-slide/focus-slide.wxml']['setImageStyle']();

f_['./pages/item/components/recommend-daojia/recommend-daojia.wxml']={};
f_['./pages/item/components/recommend-daojia/recommend-daojia.wxml']['isBadPrice'] =f_['./pages/item/common/js/wxs/is-bad-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/is-bad-price.wxs");
f_['./pages/item/components/recommend-daojia/recommend-daojia.wxml']['isBadPrice']();

f_['./pages/item/detail/detail.wxml']={};
f_['./pages/item/detail/detail.wxml']['sliceArr'] =f_['./pages/item/common/js/wxs/slice-arr.wxs'] || nv_require("p_./pages/item/common/js/wxs/slice-arr.wxs");
f_['./pages/item/detail/detail.wxml']['sliceArr']();
f_['./pages/item/detail/detail.wxml']['sortArr'] =f_['./pages/item/common/js/wxs/sort-arr.wxs'] || nv_require("p_./pages/item/common/js/wxs/sort-arr.wxs");
f_['./pages/item/detail/detail.wxml']['sortArr']();
f_['./pages/item/detail/detail.wxml']['setPrice'] =f_['./pages/item/common/js/wxs/set-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-price.wxs");
f_['./pages/item/detail/detail.wxml']['setPrice']();
f_['./pages/item/detail/detail.wxml']['util'] =f_['./pages/item/common/js/wxs/util.wxs'] || nv_require("p_./pages/item/common/js/wxs/util.wxs");
f_['./pages/item/detail/detail.wxml']['util']();
f_['./pages/item/detail/detail.wxml']['imgStyle'] =f_['./pages/item/common/js/wxs/set-image-style.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-image-style.wxs");
f_['./pages/item/detail/detail.wxml']['imgStyle']();
f_['./pages/item/detail/detail.wxml']['setFloorClass'] =f_['./pages/item/common/js/wxs/set-floor-class.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-floor-class.wxs");
f_['./pages/item/detail/detail.wxml']['setFloorClass']();
f_['./pages/item/detail/detail.wxml']['setPriceMark'] =f_['./pages/item/common/js/wxs/set-price-mark.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-price-mark.wxs");
f_['./pages/item/detail/detail.wxml']['setPriceMark']();
f_['./pages/item/detail/detail.wxml']['isBadPrice'] =f_['./pages/item/common/js/wxs/is-bad-price.wxs'] || nv_require("p_./pages/item/common/js/wxs/is-bad-price.wxs");
f_['./pages/item/detail/detail.wxml']['isBadPrice']();
f_['./pages/item/detail/detail.wxml']['actionType'] =f_['./pages/item/common/js/wxs/action-type.wxs'] || nv_require("p_./pages/item/common/js/wxs/action-type.wxs");
f_['./pages/item/detail/detail.wxml']['actionType']();
f_['./pages/item/detail/detail.wxml']['splitText'] =f_['./pages/item/common/js/wxs/split-text.wxs'] || nv_require("p_./pages/item/common/js/wxs/split-text.wxs");
f_['./pages/item/detail/detail.wxml']['splitText']();
f_['./pages/item/detail/detail.wxml']['setActivityRd'] =f_['./pages/item/common/js/wxs/set-activity-rd.wxs'] || nv_require("p_./pages/item/common/js/wxs/set-activity-rd.wxs");
f_['./pages/item/detail/detail.wxml']['setActivityRd']();
f_['./pages/item/detail/detail.wxml']['getImg'] =f_['./pages/item/common/js/wxs/get-img.wxs'] || nv_require("p_./pages/item/common/js/wxs/get-img.wxs");
f_['./pages/item/detail/detail.wxml']['getImg']();

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx25();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.apiUrlMap={itemInfo:"https://wqitem.jd.com/itemv3/wxadraw",skuLayerInfo:"https://wqitem.jd.com/itemv3/wxalayer",itemAddFav:"https://wq.jd.com/fav/comm/FavCommAdd",itemDelFav:"https://wq.jd.com/fav/comm/FavCommDel",obtainFreeCoupon:"https://wq.jd.com/activeapi/obtainjdshopfreecouponv2",awardcoupon:"https://wq.jd.com/bybtactive/baiyibutie/awardcoupon",verifyAuthUser:"https://wq.jd.com/vipplus/VerifyAuthUser",activeDraw:"https://wq.jd.com/active/active_draw",jxNewerActiveDraw:"https://wq.jd.com/pdc/sxst/draw",obtainjxAppCoupon:"https://wq.jd.com/activepersistent/couponrecommend/receivejxappvipcoupon",switchPin:"https://wq.jd.com/pinbind/switchAccount",obtainfterDiscountCoupons:"https://wq.jd.com/pdc/sxst/multidraw",queryPinStatus:"https://wq.jd.com/pinbind/QueryPinStatus",guessYouLikeNew:"https://wq.jd.com/mcoss/data/itemrec",guessYouLikeJd:"https://wq.jd.com/mcoss/datash/get",usedWareRecommend:"https://used-api.jd.com/productRelation/ware/recommend",shopAddFav:"https://wq.jd.com/fav/shop/AddShopFav",shopDelFav:"https://wq.jd.com/fav/shop/DelShopFav",specificInfo:"https://wq.jd.com/graphext/draw",specification:"https://wq.jd.com/commodity/itembranch/getspecification",addCart:"https://wq.jd.com/deal/mshopcart/addcmdy",addCardList:"https://wqjsf.jd.com/giftcardsoaCartService/addCart",feedList:"https://wq.jd.com/shopgroup_api_feed/GetSkuFeedList",cateCnName:"https://wq.jd.com/commodity/extension/getcatcnname",storeInfo:"https://wq.jd.com/commodity/extension/StoreInfo",brandStoreInfo:"https://wq.jd.com/bases/offlinestoreservice/getoffinestore",addFamilyList:"https://wq.jd.com/commodity/wish/addsku",removeFamilyList:"https://wq.jd.com/commodity/wish/delsku",itemIsReserved:"https://wq.jd.com/bases/yuyue/ItemIsReserved",guessGray:"https://storage.360buyimg.com/static-common/xcx_ppms/ppms.pagev33876.json",_recommendTabsSwitch:"https://storage.360buyimg.com/static-common/xcx_ppms/ppms.pagev36300.json",getNearLocShop:"https://wq.jd.com/commodity/lbslocshop/getnearlocshop",getShopAllAddr:"https://wq.jd.com/commodity/lbslocshop/getaddrtree",getShopListById:"https://wq.jd.com/commodity/lbslocshop/getshoplistbyaddrid",changelaglat:"https://wq.jd.com/deal/trademisc/getregioninfobylnglat",getRealPrice:"https://pe.3.cn/prices/pcpmgets",getCommentList:"https://wq.jd.com/commodity/comment/getcommentlist",getRecommendDaojiaSku:"https://wq.jd.com/commodity/extension/recommenddaojiasku",pingouTuanStatus:"https://wq.jd.com/pingou_core/GetTuanStatus_UTF8",jxLiveTuanStatus:"https://wq.jd.com/jxlivetuan/GenPayInfo",getNewerTuanSwitch:"https://wq.jd.com/jdcashback/active/queryActive",suitInfo:"https://c.3.cn/recommend",shopMemberCard:"https://wq.jd.com/commodity/extension/shopmember",getCustomUrl:"https://wq.jd.com/commodity/bespoke/getpageurl",getWantuanShareId:"https://wq.jd.com/pg_subsidy/wtuan/ShareFriend",getCommentAskFloor:"https://detail.jd.com/ware/general/floors"};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/icon-text.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.ICON_EXMPLE="https://example",exports.TEXT_EXMPLE="example",exports.DEFAULT_ERROR_MSG="系统出错了，请稍后重试～";
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/icon-text.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/interface-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.interfaceList=["/deal/mshopcart/addcmdy","/commodity/comment/getcommentlist","/fav/shop/DelShopFav","/commodity/wish/addsku","/commodity/lbslocshop/getshoplistbyaddrid","/graphext/draw","/fav/comm/FavCommDel","/itemv3/wxadraw","/commodity/bespoke/getpageurl","/commodity/wish/delsku","/activeapi/obtainjdshopfreecouponv2","/commodity/extension/shopmember","/commodity/extension/StoreInfo","/commodity/extension/recommenddaojiasku","/fav/comm/FavCommAdd","/itemv3/wxalayer","/pdc/sxst/multidraw","/commodity/lbslocshop/getnearlocshop","/fav/shop/AddShopFav","/ware/general/floors","/mcoss/datash/get","/productRelation/ware/recommend","/recommend"];
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/interface-list.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/ptag-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.EXP_DETAIL_INIT="7418.9.3",exports.EXP_DETAIL_MAINLOAD="7418.9.4",exports.VIEW_BUYING="7418.2.1",exports.VIEW_ADD_TO_CART="7418.2.2",exports.CLICK_CURRENT_FRONT_BUY="7418.2.36",exports.EXP_CURRENT_FRONT_BUY="7418.2.35",exports.CLICK_CURRENT_GO_BUY="7418.2.34",exports.EXP_CURRENT_GO_BUY="7418.2.33",exports.VIEW_GO_TO_CART="7418.2.3",exports.VIEW_GOODS_PROPERTY="7418.4.2",exports.VIEW_SELECT_COUNTS="7418.4.3",exports.VIEW_SUIT="7418.10.2",exports.VIEW_SUIT_ADD_TO_CART="7418.10.3",exports.DETAIL_NAME="7418.12.4",exports.DETAIL_SERVICE="7418.12.5",exports.EXP_VIEW_CAN_BUY="7418.9.1",exports.EXP_VIEW_CANNOT_BUY="7418.9.2",exports.VIEW_FOLD_GOODS="7418.4.1",exports.VIEW_FOLD_ADDR="7418.5.1",exports.VIEW_FOLD_PROMOTIONS="7418.6.1",exports.DETAIL_LOOK_SIMILAR_BUTTON_EXP="7418.12.16",exports.DETAIL_LOOK_SIMILAR_BUTTON="7418.12.17",exports.EXP_JX_LOOK_SIMILAR_BUTTON="7418.20.101",exports.CLICK_JX_LOOK_SIMILAR_BUTTON="7418.20.102",exports.DETAIL_STOCK_NOTICE_EXP="7418.12.18",exports.DETAIL_STOCK_NOTICE="7418.12.19",exports.DETAIL_EBOOK_PREVIEW_EXP="7418.12.27",exports.DETAIL_EBOOK_PREVIEW="7418.12.28",exports.DETAIL_MAIN_VIDEO_EXP="7418.12.29",exports.DETAIL_MAIN_VIDEO="7418.12.30",exports.DETAIL_ALLIMG_EXP="7418.12.31",exports.DETAIL_ALLIMG="7418.12.32",exports.DETAIL_3D_IMG_EXP="7418.12.47",exports.DETAIL_3D_IMG="7418.12.48",exports.EXP_LIVE_REC_VIDEO="7418.14.18",exports.CLICK_LIVE_REC_VIDEO="7418.14.19",exports.PLAY_LIVE_REC_VIDEO="7418.14.20",exports.EXIT_LIVE_REC_VIDEO="7418.14.21",exports.DETAIL_NAV_TAB_EXP="7418.12.35",exports.DETAIL_NAV_TAB_GOODS="7418.12.36",exports.DETAIL_NAV_TAB_COMMENT="7418.12.37",exports.DETAIL_NAV_TAB_DETAIL="7418.12.38",exports.DETAIL_NAV_TAB_RECOMMEND="7418.12.39",exports.DETAIL_GLOBAL_SERVICE_EXP="7418.12.20",exports.DETAIL_GLOBAL_SERVICE="7418.12.21",exports.DETAIL_ANSWER_LIST_EXP="7418.12.22",exports.CLICK_ANSWER_FLOOR="7418.12.69",exports.EXP_ANSWER_NONE="7418.45.1",exports.CLICK_ANSWER_NONE="7418.45.2",exports.DETAIL_ADDRESS_LAYER_EXP="7418.12.34",exports.DETAIL_ADDRESS_LAYER_ITEM="7418.12.33",exports.CLICK_HEADER_SHARE_BTN_PG="7418.16.87",exports.CLICK_SHARE_BTN_PG="7418.13.16",exports.DETAIL_SHARE_BTN="7418.12.40",exports.DETAIL_SHARE_BTN_2="7418.15.7",exports.DETAIL_SHARE_BTN_3="7418.15.8",exports.DETAIL_SHARE_BTN_4="7418.15.9",exports.DETAIL_SHARE_BTN_5="7418.15.10",exports.DETAIL_SHARE_TIP_EXP="7418.12.41",exports.DETAIL_SHARE_TIP_CLOSE="7418.12.42",exports.DETAIL_SHOP_CLICK="7001.1.274",exports.DETAIL_SHOP_EXP="7001.1.273",exports.DETAIL_APP_SHARE="7001.9.1",exports.DETAIL_SHARE_BTN_SAVE="7418.13.3",exports.DEATIL_SHARE_SAVE_SUCCESS="7418.13.4",exports.DETAIL_SHARE_FROM_FRIEND="7418.13.5",exports.DETAIL_SHARE_FROM_FRIEND_2="7418.15.2",exports.DETAIL_SHARE_FROM_FRIEND_3="7418.15.4",exports.DETAIL_SHARE_FROM_FRIEND_4="7418.15.6",exports.DETAIL_SHARE_FROM_FRIEND_5="7418.15.12",exports.DETAIL_SHARE_FROM_TIMELINE="7418.13.6",exports.DETAIL_SHARE_LAYER_CLOSE="7418.13.11",exports.DETAIL_SHARE_DETAIL_LAYER_CLOSE="7418.13.12",exports.DETAIL_SHARE_PIC_SUCCESS="7418.13.9",exports.DETAIL_SHARE_PIC_FAIL="7418.13.10",exports.CLICK_JX_RIGHT_TOP_SHARE_BTN="7418.16.79",exports.CLICK_JX_SHARE_BTN="7418.16.80",exports.CLICK_JX_SHARE_PANNEL_SHARE_TO_FRIEND_BTN="7418.16.82",exports.CLICK_JX_SHARE_PANNEL_HB_BTN="7418.16.83",exports.CLICK_JX_SHARE_PANNEL_CLOSE_BTN="7418.16.84",exports.CLICK_JX_SHARE_PANNEL_STL_EXP="7418.16.88",exports.CLICK_JX_SHARE_PANNEL_STL_BTN="7418.16.89",exports.CLICK_JX_SHARE_PAGE_STL_EXP="7418.16.90",exports.CLICK_JX_SHARE_PAGE_STL_BTN="7418.16.91",exports.CLICK_JX_SHARE_PAGE_STL_FREXP="7418.16.92",exports.CLICK_JX_SHARE_PAGE_STL_CLICK="7418.16.93",exports.EXP_DETAIL_BUYING_SPREE_BTN="7536.1.1",exports.DETAIL_BUYING_SPREE_BTN="7536.1.2",exports.EXP_DETAIL_BUYING_SPREE_STOCK="7536.1.3",exports.EXP_DETAIL_SUBSCRIBE_BTN="7538.1.1",exports.DETAIL_SUBSCRIBE_BTN="7538.1.2",exports.EXP_DETAIL_SUBSCRIBE_SECKILL_BTN="7538.1.3",exports.DETAIL_SUBSCRIBE_SECKILL_BTN="7538.1.4",exports.MAIN_VIDEO_SHOW="7418.14.1",exports.MAIN_VIDEO_PLAY="7418.14.2",exports.MAIN_VIDEO_CANCEL_PLAY="7418.14.3",exports.MAIN_VIDEO_CHECKOUT_IMAGES="7418.14.4",exports.MAIN_VIDEO_DIALOG="7418.14.5",exports.MAIN_VIDEO_DIALOG_CANCEL="7418.14.6",exports.CLICK_MAIN_VIDEO_TAG="7418.20.59",exports.CLICK_IMG_TAG="7418.20.61",exports.MAIN_IMAGE_CLICK="7418.14.13",exports.VIEW_COUPON="7418.7.2",exports.EXP_DETAIL_COUPON_AREA="7418.7.9",exports.CLICK_COUPON_FLOOR="7418.7.10",exports.EXP_DISCOUNT_COUPON="7418.7.3",exports.DETAIL_DISCOUNT_SUCC="7418.7.4",exports.DETAIL_COUPON_SUCC="7418.7.7",exports.DETAIL_COUPON_FAIL="7418.7.8",exports.DETAIL_BINDING_COUPON_EXP="138268.5.1",exports.DETAIL_BINDING_COUPON_BTN="138268.4.1",exports.EXP_DISCOUNT_FLOOR="7418.7.31",exports.CLICK_DISCOUNT_FLOOR="7418.7.30",exports.EXP_COUPON_FLOOR_MM="7418.7.11",exports.EXP_COUPON_FLOAT_MM="7418.7.12",exports.CLICK_COUPON_FLOAT_MM="7418.7.13",exports.SUCC_COUPON_FLOAT_MM="7418.7.14",exports.EXP_COUPON_FLOAT_MMJT="7418.7.15",exports.CLICK_COUPON_FLOAT_MMJT="7418.7.16",exports.SUCC_COUPON_FLOAT_MMJT="7418.7.17",exports.EXP_DETAIL_PROMOTION="7418.6.2",exports.DETAIL_PROMOTION_SEARCH="7418.6.6",exports.DETAIL_EXCHANGE="7418.6.4",exports.DETAIL_GIFT_PROMOTION="7418.6.8",exports.DETAIL_SUIT="7418.6.10",exports.DETAIL_TAB_INTRO="7418.3.2",exports.DETAIL_TAB_SPECS="7418.3.3",exports.DETAIL_TAB_AFTER_SALE="7418.3.4",exports.EXP_GIFT_PLUS_NO="7418.6.11",exports.CLICK_GIFT_PLUS_OPEN="7418.6.12",exports.EXP_GIFT_PLUS_YES="7418.6.13",exports.EXP_GIFT_MEMBER_NO="7418.6.14",exports.CLICK_GIFT_MEMBER_OPEN="7418.6.15",exports.EXP_GIFT_MEMBER_YES="7418.6.16",exports.EXP_GIFT_FANS_NO="7418.6.17",exports.CLICK_GIFT_FANS_OPEN="7418.6.18",exports.EXP_GIFT_FANS_YES="7418.6.19",exports.CLICK_GIFT_FOLD_OPEN="7418.6.20",exports.CLICK_GIFT_FOLD_COLSE="7418.6.21",exports.DETAIL_FOOTER_SHOP="7418.2.5",exports.DETAIL_FOOTER_SERVICE="7418.2.7",exports.DETAIL_CHONGYIN_CLICK="7418.2.14",exports.DETAIL_YUYUEKANCHE_CLICK="7418.2.16",exports.EXP_GOTO_JDHEALTH_ORDER="7418.2.18",exports.CLICK_GOTO_JDHEALTH_ORDER="7418.2.19",exports.EXP_DETAIL_FOOTER_CUSTOMIZE="7418.2.20",exports.CLICK_DETAIL_FOOTER_CUSTOMIZE="7418.2.21",exports.EXP_CHOOSE_SHOP_BTN="7418.2.22",exports.CLICK_CHOOSE_SHOP_BTN="7418.2.23",exports.EXP_DETAIL_SHOP_FLOOR="7418.11.1",exports.DETAIL_SHOP_FANS="7418.11.2",exports.DETAIL_SHOP_ALL="7418.11.3",exports.DETAIL_GOTO_SHOP="7418.11.4",exports.DETAIL_SHOP_FAV="7418.11.6",exports.DETAIL_SHOP_UNFAV="7418.11.8",exports.DETAIL_FOOTER_SAM_BUY="7418.2.9",exports.EXP_VIEW_COMMENTS="7418.8.1",exports.VIEW_COMMENT="7418.8.2",exports.VIEW_ENTRY_TOP="7418.8.12",exports.VIEW_ENTRY_BOTTOM="7418.8.13",exports.VIEW_ENTRY_TEXT="7418.8.14",exports.EXP_DETAIL_FOLD_COMMENT="7418.8.3",exports.DETAIL_FOLD_COMMENT="7418.8.4",exports.REVIEW_TAB_ALL="7418.8.5",exports.REVIEW_TAB_GOOD="7418.8.6",exports.REVIEW_TAB_MIDDLE="7418.8.7",exports.REVIEW_TAB_BAD="7418.8.8",exports.REVIEW_TAB_EXP="7418.8.9",exports.REVIEW_TAB_NEW="7418.8.10",exports.REVIEW_TAB_VEDIO="7418.8.11",exports.REVIEW_TAB_TAG="7418.8.15",exports.EXP_DETAIL_ITEM_FAV="7418.12.6",exports.DETAIL_ITEM_FAV="7418.12.7",exports.DETAIL_ITEM_FAV_BOTTOM="7418.20.164",exports.EXP_DETAIL_ITEM_UNFAV="7418.12.8",exports.DETAIL_ITEM_UNFAV="7418.12.9",exports.DETAIL_ITEM_UNFAV_BOTTOM="7418.20.165",exports.EXP_DETAIL_NAME_AD_LINK="7418.12.12",exports.CLICK_DETAIL_NAME_AD_LINK="7418.12.13",exports.EXP_DETAIL_NAME_AD_EXPAND="7418.32.5",exports.CLICK_DETAIL_NAME_AD_OPEN="7418.32.6",exports.CLICK_DETAIL_NAME_AD_PUT="7418.32.7",exports.SKU_CHANGE="7418.12.49",exports.SHOP_CHANGE="7418.12.50",exports.EXP_FXG_ZY="7418.12.52",exports.CLICK_FXG_ZY="7418.12.53",exports.EXP_FXG_ZY_QY="7001.1.358",exports.CLICK_FXG_ZY_QY="7001.1.359",exports.EXP_FXG="7418.12.54",exports.CLICK_FXG="7418.12.55",exports.EXP_PLUS_TIP="7001.1.317",exports.CLICK_PLUS_TIP="7001.1.90",exports.EXP_PLUS_TIP_SHIYONG="7001.1.318",exports.CLICK_PLUS_TIP_SHIYONG="7001.1.319",exports.EXP_PLUS_TIP_JX="7001.4.3",exports.CLICK_PLUS_TIP_JX="7001.4.4",exports.EXP_PLUS_TIP_SHIYONG_JX="7001.4.54",exports.CLICK_PLUS_TIP_SHIYONG_JX="7001.4.55",exports.EXP_PLUS_PRICE="7001.1.320",exports.EXP_PLUS_PRICE_JX="7001.4.2",exports.EXP_ACT_BPHB="7418.18.1",exports.CLICK_ACT_BPHB="7418.18.2",exports.EXP_ACT_PTQQ="7418.18.3",exports.CLICK_ACT_PTQQ="7418.18.4",exports.EXP_LINE_PRICE="7001.1.326",exports.SKU_FLOOR_VIEW="7418.4.6",exports.EXP_CART_NO_NUM="137081.10.7",exports.EXP_CART_WITH_NUM="137081.10.8",exports.CLICK_CART_NO_NUM="137081.10.9",exports.CLICK_CART_WITH_NUM="137081.10.10",exports.EXP_SDNP_TAG="7418.32.33",exports.CLICK_SDNP_I="7418.32.34",exports.EXP_RP_TAG="7418.32.35",exports.CLICK_RP_I="7418.32.36",exports.EXP_NEW_NUP_TAG="7418.32.31",exports.CLICK_NEW_NUP_I="7418.32.32",exports.GARMENT_COLOR_EXP="7418.4.12",exports.GARMENT_COLOR_ITEM_CLICK="7418.4.13",exports.GWFX_TAG_EXP="7418.12.64",exports.EXP_ITEM_RANK="7418.36.1",exports.CLICK_ITEM_RANK="7418.36.2",exports.COVER_REVIEW_EXP="7418.14.7",exports.COVER_REVIEW_CLICK="7418.14.8",exports.APP_LAUNCH_EXP="7418.21.1",exports.APP_LAUNCH_CLICK="7418.21.2",exports.APP_ACROSS_ITEM_LAUNCH_EXP="7418.21.7",exports.APP_ACROSS_ITEM_LAUNCH_CLICK="7418.21.8",exports.BOTTOM_APP_LAUNCH_EXP="7418.21.3",exports.BOTTOM_APP_LAUNCH_CLICK="7418.21.4",exports.BOTTOM_APP_ACROSS_ITEM_LAUNCH_EXP="7418.21.9",exports.BOTTOM_APP_ACROSS_ITEM_LAUNCH_CLICK="7418.21.10",exports.COMMENT_ASK_APP_LAUNCH_EXP="7418.21.5",exports.COMMENT_ASK_APP_LAUNCH_CLICK="7418.21.6",exports.COMMENT_ASK_APP_ACROSS_ITEM_LAUNCH_EXP="7418.21.11",exports.COMMENT_ASK_APP_ACROSS_ITEM_LAUNCH_CLICK="7418.21.12",exports.COMMENT_ASK_APP_LAUNCH_TOAST_EXP="7418.16.53",exports.COMMENT_ASK_APP_LAUNCH_TOAST_OPEN_CLICK="7418.16.54",exports.COMMENT_ASK_APP_LAUNCH_TOAST_VIEW_CLICK="7418.16.55",exports.COMMENT_ASK_APP_LAUNCH_TOAST_CLOSE_CLICK="7418.16.56",exports.STORE_INFO_EXP="7418.12.62",exports.STORE_INFO_CLICK="7418.12.63",exports.USED_GOODS_EXP="7418.19.1",exports.USED_GOODS_CLICK="7418.19.2",exports.EXP_JINGXUAN="7418.12.67",exports.CLICK_JINGXUAN_CHANNEL="7418.12.68",exports.ADDED_SERVICES_EXP="7418.4.15",exports.ADDED_SERVICES_CLICK="7418.4.16",exports.CLICK_NAV_GOODS="7418.16.23",exports.CLICK_NAV_DETAIL="7418.16.24",exports.CLICK_NAV_COMMENT="7418.16.25",exports.CLICK_NAV_REC="7418.16.26",exports.CLICK_SHARE_BTN="7418.16.29",exports.EXP_REC_TUAN="7418.16.1",exports.CLICK_TUAN="7145.8.12",exports.EXP_PLAY_WAY="7418.16.2",exports.CLICK_PLAY_WAY="7145.8.5",exports.CLICK_PRICE="7145.8.21",exports.CLICK_GOTO_TUAN="7145.8.1",exports.EXP_PROMO_FLOOR="7418.16.7",exports.CLICK_PROMO_ON="7418.16.8",exports.CLICK_PROMO_OFF="7418.16.9",exports.EXP_SKU_FLOOR="7418.16.10",exports.CLICK_SKU_FLOOR="7145.8.18",exports.EXP_ADDRESS_FLOOR="7418.16.12",exports.CLICK_ADDRESS="7418.16.13",exports.EXP_GUESS_YOU_LICK_FLOOR="7418.16.18",exports.CLICK_GUESS_YOU_LIKE_FLOOR="7418.35.1",exports.CLICK_GUESS_YOU_LIKE_MORE="7418.35.2",exports.CLICK_QUICK_NAV="7418.16.20",exports.CLICK_QUICK_NAV_MY_PINGOU="7418.16.21",exports.CLICK_QUICK_NAV_PINGOU="7418.16.22",exports.EXP_CONFIRM_BTN="7418.16.28",exports.CLICK_PINGOU_INDEX="7145.8.20",exports.CLICK_PINGOU_BOTTOM_TIP="7145.8.12",exports.EXP_PINGOU_SHARE_TIP="7418.12.57",exports.CLICK_PINGOU_SHARE_TIP="7418.12.58",exports.EXP_COMMON_BUY="7415.8.21",exports.EXP_START_TUAN="7415.8.1",exports.CLICK_PINGOU_ADD_TO_CART="7418.16.31",exports.CLICK_PINGOU_BUY="7418.16.32",exports.CLICK_GOTO_CART="7418.16.34",exports.EXP_FAMILY_ENTER_NOT_IN="7418.22.7",exports.CLICK_FAMILY_ENTER_NOT_IN="7418.22.8",exports.EXP_FAMILY_CONFIRM_ADD="7418.22.9",exports.CLICK_FAMILY_CONFIRM_ADD_ENTER="7418.22.10",exports.CLICK_FAMILY_CONFIRM_ADD_CLOSE="7418.22.11",exports.EXP_FAMILY_ENTER_IN="7418.22.12",exports.CLICK_FAMILY_ENTER_IN="7418.22.13",exports.EXP_FAMILY_CONFIRM_REMOVE="7418.22.14",exports.CLICK_FAMILY_CONFIRM_REMOVE_ENTER="7418.22.15",exports.CLICK_FAMILY_CONFIRM_REMOVE_CLOSE="7418.22.16",exports.EXP_FANXIAN_PRICE="7418.20.1",exports.EXP_FANXIAN_PRICE_I="7418.20.2",exports.EXP_BIPIN_NOTICE="7418.20.3",exports.EXP_BIPIN_BANNER="7418.20.4",exports.CLICK_BIPIN_BANNER_ICON="7418.20.116",exports.EXP_TUAN_RECOMMEND="7418.20.5",exports.EXP_FRIEND_TUAN_RECOMMEND="7418.20.52",exports.CLICK_FRIEND_TUAN_RECOMMEND="7418.20.53",exports.EXP_SINGLEBUG_ALERT="7418.20.6",exports.CLICK_SINGLEBUG_ALERT_CANCLE="7418.20.7",exports.CLICK_SINGLEBUG_ALERT_CONFIRM="7418.20.8",exports.EXP_FACTORYSUPPLY="7418.20.9",exports.CLICK_FACTORYSUPPLY="7418.20.10",exports.EXP_RETURN_TO_WEISHI="7418.12.70",exports.CLICK_RETURN_TO_WEISHI="7418.12.71",exports.EXP_GAOFAN_NOTICE="7418.20.21",exports.EXP_QUANFAN_NOTICE="7418.20.22",exports.EXP_FLOOR_DISCOUNT="7418.20.34",exports.CLICK_FLOOR_DISCOUNT="7418.20.35",exports.EXP_FLOOR_PROMOTE="7418.20.36",exports.EXP_BELT_LANEWERTUAN="7418.20.23",exports.EXP_BELT_NEWERTUAN="7418.20.24",exports.EXP_BELT_GAOFAN="7418.20.25",exports.EXP_BELT_QUANFAN="7418.20.26",exports.EXP_BELT_BUTIE="7418.20.27",exports.EXP_ADDRESS_DELIVERY="7418.20.31",exports.EXP_ADDRESS_JDWULIU="7418.20.32",exports.EXP_ADDRESS_FREIGHT="7418.20.33",exports.CLICK_BANNER_ICON="7418.16.38",exports.EXP_PINGOU_ACTIVE_ENTRY="7418.16.43",exports.CLICK_PINGOU_ACTIVE_ENTRY="7418.16.44",exports.CLICK_PINGOU_WANFA="7418.20.42",exports.EXP_JXAPP_EXCLUSIVE_FLOOR="7418.16.45",exports.EXP_JXAPP_EXCLUSIVE_FLOOR_FANXIAN="7418.16.46",exports.CLICK_JXAPP_EXCLUSIVE_FLOOR="7418.16.48",exports.EXP_JXAPP_EXCLUSIVE_LAYER_FANXIAN="7418.16.49",exports.CLICK_JXAPP_EXCLUSIVE_LAYER_BTN="7418.16.51",exports.EXP_PLUSZX_BANNER="7418.23.1",exports.EXP_PLUSZX_OPENTIP="7418.23.2",exports.CLICK_PLUSZX_OPENTIP="7418.23.3",exports.EXP_PLUSZX_OPENBTN="7418.23.4",exports.CLICK_PLUSZX_OPENBTN="7418.23.5",exports.EXP_PLUSZX_OPENBTN_GRAY="7418.23.6",exports.EXP_PLUSZXSHOP_BANNER="7418.23.20",exports.EXP_PLUSZXSHOP_OPENTIP="7418.23.21",exports.CLICK_PLUSZXSHOP_OPENTIP="7418.23.22",exports.EXP_PLUSZXSHOP_OPENBTN="7418.23.23",exports.CLICK_PLUSZXSHOP_OPENBTN="7418.23.24",exports.EXP_PLUSZXSHOP_OPENBTN_GRAY="7418.23.25",exports.LAYER_SKU_CHANGE="7418.4.7",exports.LAYER_SKU_CLOSE="7418.4.8",exports.LAYER_SKU_TWO_CONFIRM_EXP="7418.4.9",exports.LAYER_SKU_TOW_CONFIRM="7418.4.10",exports.LAYER_SKU_COVER_VIEW="7418.4.11",exports.LAYER_SKU_COVER_VIEW_PINGOU="7418.16.33",exports.EXP_JXAPPZX="7418.20.70",exports.EXP_JXAPPZX_CREATETUAN_BTN="7418.20.62",exports.CLICK_JXAPPZX_CREATETUAN_BTN="7418.20.63",exports.EXP_JXAPPZX_JOINTUAN="7418.20.64",exports.CLICK_JXAPPZX_JOINTUAN="7418.20.65",exports.CLICK_SPJXAPPZX_BUY_BTN="7418.20.72",exports.CLICK_JXAPPZX_ADDCART_BTN="7418.20.83",exports.EXP_JXAPPNEWERZX="7418.20.155",exports.EXP_JXAPPNEWERZX_CREATETUAN_BTN="7418.20.147",exports.CLICK_JXAPPNEWERZX_CREATETUAN_BTN="7418.20.148",exports.EXP_JXAPPNEWERZX_JOINTUAN="7418.20.149",exports.CLICK_JXAPPNEWERZX_JOINTUAN="7418.20.150",exports.CLICK_JXAPPNEWERZX_BUY_BTN="7418.20.154",exports.EXP_JXAPPNEWERZX_KLTOAST="7418.20.151",exports.EXP_DRUG_JUMP_HEALTHWXAPP_ALERT="7418.27.2",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_NOT="7418.27.3",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_OPEN="7418.27.4",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_SUCCESS="7418.27.5",exports.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_FAIL="7418.27.6",exports.EXP_RETURN_FORM_HEALTHWXAPP="7418.27.7",exports.EXP_YJS_JUMP_HEALTHWXAPP_ALERT="7418.27.9",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_NOT="7418.27.10",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_OPEN="7418.27.11",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_SUCCESS="7418.27.12",exports.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_FAIL="7418.27.13",exports.CLICK_LOOK_BOTTOM_SHOP="7418.12.87",exports.EXP_WANTUAN_HELP_YAOQING="7418.40.1",exports.CLICK_WANTUAN_YAOQING="7418.40.2",exports.EXP_WANTUAN_HELP_CANTUAN="7418.40.3",exports.CLICK_WANTUAN_HELP_CANTUAN="7418.40.4",exports.EXP_WANTUAN_HELP_LAUNCHAPP="7418.40.5",exports.CLICK_WANTUAN_HELP_LAUNCHAPP="7418.40.6",exports.CLICK_WANTUAN_HELP_TOUCHMOVE="7418.40.7",exports.EXP_WANTUAN_ROW_YAOQING="7418.40.8",exports.CLICK_WANTUAN_BTN_CANTUAN="7418.40.11",exports.EXP_WANTUAN_BTN_LAUNCHAPP="7418.40.12",exports.CLICK_WANTUAN_BTN_LAUNCHAPP="7418.40.13",exports.EXP_WANTUAN_BTN_CANTUAN_TIP="7418.40.14",exports.EXP_WANTUAN_FRIEND_TOAST="7418.40.18",exports.CLICK_WANTUAN_FRIEND_TOAST="7418.40.19",exports.CLICK_WANTUAN_FRIEND_TOAST_CLOSE="7418.40.23",exports.EXP_BOTTOM_BTN_REGULAR_BUY="7418.2.28",exports.CLICK_BOTTOM_BTN_REGULAR_BUY="7418.2.29",exports.JD_SHARE_FIREND="7418.13.19",exports.JD_SHARE_FIREND2="7418.13.20",exports.JD_SHARE_FROM_FIREND="7418.13.21",exports.JD_SHARE_FROM_TIMELINE="7418.13.22",exports.JD_SHARE_TIMELINE_LAND_EXP="7418.13.23",exports.JD_SHARE_TIMELINE_LAND_CLICK="7418.13.24",exports.JD_SHARE_TIMELINE_FROM_LAND="7418.13.25",exports.JD_SHARE_RIGHT_BTN_CLICK="7418.38.1",exports.JD_SHARE_FLOAT_FIREND_CLICK="7418.38.2",exports.JD_SHARE_FLOAT_FIREND_NO="7418.38.3",exports.JD_SHARE_FLOAT_FIREND_SP="7418.38.4",exports.JD_SHARE_FLOAT_FROM_FIREND="7418.38.5",exports.JD_SHARE_FLOAT_HB_CLICK="7418.38.6",exports.JD_SHARE_FLOAT_HB_SUCCESS="7418.38.7",exports.JD_SHARE_FLOAT_HB_FAILD="7418.38.8",exports.JD_SHARE_FLOAT_HB_SAVE="7418.38.9",exports.JD_SHARE_FLOAT_HB_SAVE_SUCCESS="7418.38.10",exports.JD_SHARE_FLOAT_HB_SAVE_FAILD="7418.38.11",exports.JD_SHARE_FLOAT_HB_CLOSE="7418.38.12",exports.JD_SHARE_FROM_HB_LONGTAP="7418.38.13",exports.JD_SHARE_FLOAT_CLOSE="7418.38.16",exports.EXP_ONLIVE_VIDEO_WINDOW="7418.20.86",exports.CLICK_ONLIVE_VIDEO_WINDOW="7418.20.87",exports.CLICK_ONLIVE_VIDEO_WINDOW_CLOSE="7418.20.88",exports.EXP_JDLIVE_ICON="7418.14.22",exports.CLICK_JDLIVE_ICON="7418.14.23",exports.EXP_JDSHOPLIVE_BUBBLE="7418.14.26",exports.CLICK_JDSHOPLIVE_BUBBLE="7418.14.27",exports.EXP_QP_BUY_BTN="7418.20.105",exports.CLICK_QP_BUY_BTN="7418.20.106",exports.EXP_QP_BUY_BTN_LOGIN="7418.20.109",exports.CLICK_QP_BUY_BTN_LOGIN="7418.20.110",exports.EXP_BUTIE_OPEN_TUAN="7418.20.99",exports.CLICK_BUTIE_OPEN_TUAN="7418.20.100",exports.EXP_FLOOR_DISCOUNT_ALL_PG="7418.20.128",exports.EXP_LAYER_COUPON_CANGET_PG="7418.20.127",exports.EXP_JXVIP_NOVIP_ROW="7418.7.20",exports.CLICK_JXVIP_NOVIP_ROW="7418.7.21",exports.EXP_JXVIP_ISVIP_ROW="7418.7.22",exports.CLICK_JXVIP_ISVIP_ROW="7418.7.23",exports.CLICK_JXVIP_OPEN="7418.7.25",exports.EXP_JXVIP_GODCOUPON="7418.7.26",exports.CLICK_JXVIP_GODCOUPON="7418.7.27",exports.EXP_JXVIP_NORMALCOUPON="7418.7.28",exports.CLICK_JXVIP_NORMALCOUPON="7418.7.29",exports.JDSKU_EXP_JXVIP_NOVIP_ROW="7418.7.34",exports.JDSKU_CLICK_JXVIP_NOVIP_ROW="7418.7.35",exports.JDSKU_EXP_JXVIP_ISVIP_ROW="7418.7.36",exports.JDSKU_CLICK_JXVIP_ISVIP_ROW="7418.7.37",exports.JDSKU_EXP_JXVIP_OPEN="7418.7.38",exports.JDSKU_CLICK_JXVIP_OPEN="7418.7.39",exports.JDSKU_EXP_JXVIP_GODCOUPON="7418.7.40",exports.JDSKU_CLICK_JXVIP_GODCOUPON="7418.7.41",exports.JDSKU_EXP_JXVIP_NORMALCOUPON="7418.7.42",exports.JDSKU_CLICK_JXVIP_NORMALCOUPON="7418.7.43",exports.EXP_JXNEWER_COUPON_CANUSE="7418.20.129",exports.CLICK_JXNEWER_COUPON_CANUSE="7418.20.130",exports.EXP_LAYER_COUPON_CANUSE_PG="7418.7.18",exports.CLICK_LAYER_COUPON_CANUSE_PG="7418.7.19",exports.EXP_MANMIAN_PROMOTE_FLOOR="7418.20.159",exports.CLICK_MANMIAN_PROMOTE_JUMP="7418.20.160",exports.EXP_ITEM_TITLE_EXPAND_ICON="7418.20.117",exports.CLICK_ITEM_TITLE_EXPAND_ICON="7418.20.118",exports.EXP_SERVICE_ROW_PG="7418.20.138",exports.CLICK_SERVICE_ROW_PG="7418.20.139",exports.CLICK_SERVICE_LAYER_INDUSTRYLINK_PG="7418.20.140",exports.CLICK_SERVICE_LAYER_FACVIDEO_PG="7418.20.141",exports.CLICK_SERVICE_LAYER_FACIMG_PG="7418.20.142",exports.CLICK_SERVICE_LAYER_QAIMG_PG="7418.20.146",exports.CLICK_DETAIL_PIC="7418.16.68",exports.EXP_LONGPRESS_DETAIL_PIC_PANNEL="7418.16.74",exports.CLICK_LONGPRESS_PANNEL_SHARE="7418.16.75",exports.CLICK_LONGPRESS_PANNEL_POSTER="7418.16.76",exports.CLICK_LONGPRESS_PANNEL_CANCEL="7418.16.77",exports.EXP_JXNEWER_COUPON_TOAST_SEND="7418.20.111",exports.EXP_JXNEWER_COUPON_TOAST_DRAW="7418.20.112",exports.EXP_JXNEWER_COUPON_TOAST_LOGIN="7418.20.113",exports.CLICK_JXNEWER_COUPON_TOAST_LOGIN="7418.20.114",exports.EXP_JXNEWER_COUPON_BANNER_LOGIN="7418.20.107",exports.CLICK_JXNEWER_COUPON_BANNER_LOGIN="7418.20.108",exports.CLICK_JXNEWER_COUPON_POPUP="7418.20.115",exports.EXP_PINGOU_HUICHANG_ENTRY="7418.41.1",exports.CLICK_PINGOU_HUICHANG_ENTRY="7418.41.2",exports.EXP_NEW_SSCARD_UNOPEN={1:"7418.18.17",6:"7418.18.21",8:"7418.18.25",13:"7418.18.29"},exports.EXP_NEW_SSCARD_OPENED={1:"7418.18.19",6:"7418.18.23",8:"7418.18.27",13:"7418.18.31"},exports.EXP_NEW_SQCARD_UNOPEN="7418.18.33",exports.EXP_FCOUPONFISSION="7418.7.48",exports.CLICK_LIVE_SECOND_KILL="7418.20.156",exports.CLICK_SEARCH_BAR="7418.31.2",exports.CLICK_BACK_TO_TOP="7418.12.91",exports.EXP_WAISTBAND="7418.30.1",exports.EXP_WAISTBAND_COMPOSE="7418.30.2",exports.CLICK_WAISTBAND_COMPOSE="7418.30.3",exports.EXP_WAISTBAND_COMPOSE_WITHPRICE="7418.30.4",exports.CLICK_WAISTBAND_COMPOSE_WITHPRICE="7418.30.5",exports.EXP_BRAND_VIP_COUPON_NOT_OPEN="7418.7.44",exports.EXP_BRAND_VIP_COUPON_OPEN="7418.7.45",exports.CLICK_BRAND_VIP_COUPON_OPEN="7418.7.46",exports.CLICK_BRAND_VIP_COUPON_DRAW="7418.7.47",exports.EXP_YUSHOU="7418.23.38",exports.CLICK_YUSHOU_MAIN_BTN="7418.23.42",exports.CLICK_JOIN_TUAN="7418.20.161",exports.CLICK_BUY="7418.20.162",exports.CLICK_BUY_PG="7418.20.163",exports.EXP_DISCOUNT_LAYER_BYBT_COUPON="7418.48.1",exports.CLICK_DISCOUNT_LAYER_BYBT_COUPON="7418.48.2",exports.EXP_BUTTON_TIPS_BYBT_LOGIN="7418.48.3",exports.CLICK_BUTTON_TIPS_BYBT_LOGIN="7418.48.4",exports.EXP_BUTTON_TIPS_BYBT_BIND_PIN="7418.48.5",exports.CLICK_BUTTON_TIPS_BYBT_BIND_PIN="7418.48.6",exports.EXP_PRICE_FLOOR_BYBT_COUPON_PRICE="7418.48.7",exports.CLICK_PRICE_FLOOR_BYBT_COUPON_PRICE="7418.48.8",exports.CLICK_LOGISTICS="7418.51.6",exports.EXP_yugao="7418.58.1",exports.EXP_zhibo="7418.58.3",exports.click_yugao="7418.58.2",exports.click_zhibo="7418.58.4";
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/ptag-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/stream-constants.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PAGEID="W_jdgwxcx_productdetail",exports.CLICK_PAYNOW="W_jdgwxcx_productdetail_paynow",exports.CLICK_ADDTOCART="W_jdgwxcx_productdetail_addtocawxcx_productdetail_addtocart",exports.CLICK_SHOPINGCART="W_jdgwxcx_productdetail_shoppingcart",exports.CLICK_CUSTOMERSERVICE="W_jdgwxcx_productdetail_customerservice",exports.CLICK_SHOP="W_jdgwxcx_productdetail_shop",exports.CLICK_PRICEREDUCTIONREMINDER="W_jdgwxcx_productdetail_pricereductionreminder",exports.CLICK_FAMILYLIST="W_jdgwxcx_productdetail_familylist",exports.CLICK_COLLECTION="W_jdgwxcx_productdetail_collection",exports.CLICK_COLLECTCOUPONS="W_jdgwxcx_productdetail_collectcoupons",exports.CLICK_SHAREWECHAT="W_jdgwxcx_productdetail_sharewechat",exports.CLICK_FENFENKA="W_jdgwxcx_productdetail_fenfenka",exports.CLICK_SEARCH="W_jdgwxcx_productdetail_search",exports.CLICK_SHIPIN="W_jdgwxcx_productdetail_shipin",exports.CLICK_SELECTED="W_jdgwxcx_productdetail_selected",exports.CLICK_SENDTO="W_jdgwxcx_productdetail_sendto",exports.CLICK_LABEL="W_jdgwxcx_productdetail_label",exports.CLICK_RANKINGLIST="W_jdgwxcx_productdetail_rankinglist",exports.CLICK_EVALUATIONDETAILS="W_jdgwxcx_productdetail_evaluationdetails",exports.CLICK_ALLEVALUATION="W_jdgwxcx_productdetail_allevaluation",exports.CLICK_QANDA="W_jdgwxcx_productdetail_QandA",exports.CLICK_COLLECTIONSTORE="W_jdgwxcx_productdetail_Collectionstore",exports.CLICK_ENTERTHESTORE="W_jdgwxcx_productdetail_Enterthestore",exports.CLICK_RECOVERY="W_jdgwxcx_productdetail_recovery",exports.CLICK_UPARROW="W_jdgwxcx_productdetail_uparrow",exports.CLICK_DETAILSEXPAND="W_jdgwxcx_productdetail_Detailsexpand",exports.CLICK_4TAB="W_jdgwxcx_productdetail_4tab",exports.CLICK_FISSIONCOUPON="W_jdgwxcx_productdetail_fissioncouponclick",exports.EXP_FISSIONCOUPON="W_jdgwxcx_productdetail_fissioncouponexpo",exports.EXP_MAINSHIPIN="W_jdgwxcx_productdetail_playbuttonxpo",exports.EXP_MAINPICTUREVIDEOEXPO="W_jdgwxcx_productdetail_mainpicturevideoexpo",exports.EXP_FENFENKASUBCARD="W_jdgwxcx_productdetail_subcardfloorexpo",exports.CLICK_FENFENKASUBCARD="W_jdgwxcx_productdetail_subcardfloorclick",exports.EXP_FENFENKASUBCARDELASTIC="W_jdgwxcx_productdetail_subcardelasticlayerexpo",exports.CLICK_FENFENKASUBCARDELASTIC="W_jdgwxcx_productdetail_subcardelasticlayerclick",exports.EXP_WENDOCTOR_BTN="W_jdgwxcx_productdetail_consultationiconexpo",exports.CLICK_WENDOCTOR_BTN="W_jdgwxcx_productdetail_consultationiconeclick",exports.EXP_WENDOCTOR_BUBBLE="W_jdgwxcx_productdetail_consultationbubbleexpo",exports.CLICK_WENDOCTOR_BUBBLE="W_jdgwxcx_productdetail_consultationbubbleclick",exports.EXP_PLUS_NEW_FLOOR="W_jdgwxcx_productdetail_pluspullnewexpo",exports.CLICK_PLUS_NEW_FLOOR="W_jdgwxcx_productdetail_pluspullnewclick",exports.EXP_PLUS_NEW_POPUP="W_jdgwxcx_productdetail_pluspullnewopenexpo",exports.CLICK_PLUS_NEW_POPUP="W_jdgwxcx_productdetail_pluspullnewopenclick",exports.EXP_GUESS_YOU_LIKE="W_jdgwxcx_productdetail_guessyoulikeexpo",exports.CLICK_GUESS_YOU_LIKE="W_jdgwxcx_productdetail_guessyoulike",exports.CLICK_GUESS_YOU_LIKE_MORE="W_jdgwxcx_productdetail_guessyoulikemoreclick",exports.EXP_PLUS_SUPER="W_jdgwxcx_productdetail_plussupersubsidyexpo",exports.CLICK_PLUS_SUPER="W_jdgwxcx_productdetail_plussupersubsidy",exports.EXP_JX_SERVICE="W_jdgwxcx_productdetail_serviceexposureexpo",exports.CLICK_JX_SERVICE="W_jdgwxcx_productdetail_serviceclick",exports.EXP_PYBY="W_jdgwxcx_productdetail_pybybeltexpo",exports.CLICK_PYBY="W_jdgwxcx_productdetai_pybybelt",exports.EXP_THREE_ORDER="W_jdgwxcx_productdetail_thrOrdGiftProgbarExpo",exports.CLICK_THREE_ORDER="W_jdgwxcx_productdetail_thrOrdGiftProgbar",exports.CLICK_PROM="W_jdgwxcx_productdetail_prom",exports.CLICK_COUPON_LIST="W_jdgwxcx_productdetail_couponlist",exports.CLICK_EDP="W_jdgwxcx_productdetail_edlp",exports.Click_W_jdgwxcx_productdetail_mainshipin="W_jdgwxcx_productdetail_mainshipin";
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/stream-constants.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/ump-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../js/util/util.js"),t="1129"==getApp().scene,a={BIZ_ID_WQVUE:e.ENV.isPingouXcx?1307:1240,BIZ_ID:e.ENV.isPingouXcx?1508:1507,itemInfo:t?99:1,skuLayerInfo:1,itemAddFav:4,itemDelFav:5,addCart:6,guessYouLikeNew:7,suitInfo:8,addCardList:12,pingouTuanStatus:22,obtainfterDiscountCoupons:30,getWantuanShareId:31,jxLiveTuanStatus:32,awardcoupon:33,organizeErr:101,mainImgFail:29,launchApp:2,importProduct:15};exports.default=a;
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/ump-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/constants/ump-helper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.umpHelper=exports.BIZ_ID=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("@biz/ump-helper")),r=require("../../../../common/fe_report/usability.js"),t=exports.BIZ_ID=1778;exports.umpHelper=new e.default(t,{umpFn:function(e){(0,r.umpBiz)(e)},pageOperations:{detailViewed:1,detailLoginError:2,detailParameterOne:3,detailParameterTwo:4,detailParameterThree:5,detailParameterFour:6,detailParameterOpts:8,detailParameterYujiazai:9,detailParameterScene:10},exceptionOperations:{empty:300}});
},{isPage:false,isComponent:false,currentFile:'pages/item/common/constants/ump-helper.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/grayscale/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=getApp().env,t="develop"===e?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",d="develop"===e?"https://beta-api.m.jd.com":"https://api.m.jd.com";exports.baseApi=t,exports.baseNewApi=d;exports.FUCTIONID_MAP={"/itemv3/wxadraw":{functionId:"wm_detail_primary",templateId:"wm_fp_01"},"/itemv3/wxalayer":{functionId:"wm_detail_switch",templateId:"wm_fp_01"},"/graphext/draw":{functionId:"wm_detail_graphic",templateId:"wm_fp_graphic_01"},"/activeapi/obtainjdshopfreecouponv2":{functionId:"wm_detail_draw_coupon"},"/pdc/sxst/multidraw":{functionId:"wm_detail_batch_draw_coupon"},"/commodity/comment/getcommentlist":{functionId:"getCommentListAppletForJd"},"/commodity/lbslocshop/getnearlocshop":{functionId:"wm_detail_near_loc_store_list"},"/commodity/extension/shopmember":{functionId:"wm_detail_shopMember"},"/commodity/bespoke/getpageurl":{functionId:"wm_detail_bespoke_getpageurl"},"/commodity/extension/StoreInfo":{functionId:"wm_detail_near_store"},"/commodity/extension/recommenddaojiasku":{functionId:"wm_detail_near_store_recommend_sku"},"/commodity/lbslocshop/getshoplistbyaddrid":{functionId:"wm_detail_store_near_stores"},"/commodity/wish/delsku":{functionId:"wm_detail_family_wish_del"},"/commodity/wish/addsku":{functionId:"wm_detail_family_wish_add"},"/fav/shop/DelShopFav":{functionId:"wm_detail_fav_shop_del"},"/fav/shop/AddShopFav":{functionId:"wm_detail_fav_shop_add"},"/fav/comm/FavCommAdd":{functionId:"wm_detail_fav_comm_add"},"/fav/comm/FavCommDel":{functionId:"wm_detail_fav_comm_del"},"/deal/mshopcart/addcmdy":{functionId:"deal_mshopcart_addCmdy"},"/ware/general/floors":{functionId:"wm_detail_floors",templateId:"floor_01"},"/mcoss/datash/get":{functionId:"recommend_like"},"/productRelation/ware/recommend":{functionId:"paipai.relation.ware.recommend"},"/recommend":{functionId:"pc_recommend"}},exports.ROUTER_MAP={},exports.PSIGN_APPID={getCommentListAppletForJd:"565d6",wm_detail_near_store_recommend_sku:"567d3",wm_detail_fav_shop_add:"f3fe1",wm_detail_fav_shop_del:"cef8a",wm_detail_near_store:"e6629",wm_detail_fav_comm_add:"369f7",wm_detail_fav_comm_del:"b0226",recommend_like:"c6cc7",wm_detail_family_wish_add:"349e4",wm_detail_family_wish_del:"b6cbd",wm_detail_primary:"62794",wm_detail_shopMember:"61917","paipai.relation.ware.recommend":"4cc1c"},exports.EID=["wm_detail_primary","recommend_like","wm_detail_near_store_recommend_sku","wm_detail_fav_shop_add","wm_detail_fav_shop_del","wm_detail_near_store","wm_detail_fav_comm_add","wm_detail_fav_comm_del","paipai.relation.ware.recommend","wm_detail_shopMember"],exports.CLIENT_PAGEID=["wm_detail_primary","recommend_like"];
},{isPage:false,isComponent:false,currentFile:'pages/item/common/grayscale/const.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/grayscale/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.get_trade_config=exports.login=exports.LOGIN_OPTIONS=void 0;var t=require("../../../../common/request/request.js"),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}(require("../../../../common/login/loginv1.js")),r=require("../../../../common/visitkey"),i=e(require("../../../../libs/promise.min.js")),n=e(require("../../../../common/wxcontext")),u=require("./const.js"),s="golden-trade",a=exports.LOGIN_OPTIONS={loginColor:{biz:s},mode:"silent"};exports.login=o,exports.get_trade_config=function(){var e=function(e,o){t.request.get({url:u.baseApi,data:{functionId:"trade_config",appid:n.default.isXCX?"myJd_small":"myJd",body:JSON.stringify({bizType:"2",source:"abConfig",platform:n.default.isXCX?"2":"3",uuid:(0,r.checkVisitKey)(),extParam:{abModule:"detail"}}),loginType:1,loginWQBiz:s},channel:"http-direct"}).then(function(t){var r=t.body,i=(t.header,r);0==i.code?e(i):o(i)}).catch(function(e){var t=e.code;e.message,o(t)})};return new i.default(function(t,r){o.getLoginPromise(!!n.default.isXCX&&a).then(function(o){e(t,r)}).catch(function(o){e(t,r)})})};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/grayscale/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/behaviors/component.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=Behavior({ready:function(){console.log("【商详v3】"+this.is+"组件ready")}});
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/behaviors/component.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/behaviors/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=Behavior({behaviors:[],properties:{popupLayerObj:Object},data:{isShowPopup:!1,isShowPopupAnim:!1},observers:{popupLayerObj:function(e){this.observeFlagChange(e&&e.show)}},methods:{observeFlagChange:function(e){var o=this;if(e){this.setData({isShowPopup:!0});var t=setTimeout(function(){clearTimeout(t),o.setData({isShowPopupAnim:!0})},100)}else{this.setData({isShowPopupAnim:!1});var s=setTimeout(function(){clearTimeout(s),o.setData({isShowPopup:!1})},100)}},onCloseLayer:function(){this.triggerEvent("onCloseLayer")}}});
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/behaviors/popup.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/handler/action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function i(e,t){var i=t||{},r=i.svcplus,n=void 0===r?[]:r,s=i.ycServices,u=void 0===s?[]:s,o=i.extServices,a=void 0===o?[]:o,c={};if(u.length){var d=e.isVirtualSuit||e.isSuit?e.itemId||"":"",l=u.map(function(t){return[t.sku,"","","","",e.skuId,d,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");l&&Object.assign(c,{yccommlist:l})}if(a.length){var p=a.map(function(t){return[t.sku,"",e.buyNum||1,e.skuId,1===e.polyType?7:8,e.skuId,0==e.pid?"":e.pid,0].join(",")}).join("$");p&&Object.assign(c,{ybcommlist:p})}if(n.length){var f=e.isVirtualSuit||e.isSuit?e.itemId||"":"",m=n.map(function(t){return[t.sku,"","","","",e.skuId,f,e.isVirtualSuit?"suitType:1":""].join(",")}).join("$");m&&Object.assign(c,{jdhscommlist:m})}return c}function r(e,t){var n=(0,c.getUserAddressID)();return new u.default(function(u,c){var f={},m=void 0;e.isRelated?m=e.skuid:e.sku?m=e.sku:t.skuId&&(m=t.skuId);var h=void 0;h=e.orderCashBack?[m,e.shopid||"",e.buyNum||1,e.isRelated?"":m,e.isRelated?4:1,0,0,"orderCashBack:"+e.orderCashBack||""]:[m,e.shopid||"",e.buyNum||1,e.isRelated?"":m,e.isRelated?4:1,0,0],e.str&&h.push(e.str),e.services&&(f=i({skuId:m,polyType:e.isRelated?4:1,isSuit:!!e.isRelated},e.services));var v=s({scene:2,reg:1,type:e.type||0,commlist:h.join(","),locationid:n.split("_").slice(0,3).join("-"),t:Math.random()},f);d.get("3c_shop","").then(function(i){var n=i.id||"";n&&(v.shopid=n),p.addCart(v).then(function(i){var n=i.errId,s="";if("0"==n){var d=1*i.cart.mainSkuNum;l.ENV.isPingouXcx||o.default.JD.cookie.set("cartNum",d,43200),u(d)}else"8968"==n?s="商品数量最大超过200":"8969"==n?s=i.errMsg||"加入失败，您的购物车已满":"13"==n?a.doLogin().then(function(){r(e,t).then(function(e){u(e)}).catch(function(e){var t=e.code,i=e.message;c({code:t,message:i})})}).catch(function(e,t){c({message:"用户未登录",code:13})}):s="添加失败，请稍后再试";s&&c({message:s,code:n})}).catch(function(e){var t=e.code,i=e.message;c({code:t,message:i})})})})}function n(){return p.verifyAuthUrl().then(function(e){return 0==e.retcode?u.default.resolve(e):u.default.reject({code:e.retcode})}).catch(function(e){var t=e.code,i=e.message;return u.default.reject({code:t,message:i})})}Object.defineProperty(exports,"__esModule",{value:!0});var s=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(e[r]=i[r])}return e};exports.getServicesCommList=i,exports.addCart=r,exports.getTuanStatus=function(e){var t=e.skuId,i=e.activeId,r=e.tuanId,n=e.nickname,s=e.headUrl,a=e.isNewerSingleTuan,c=e.isCpsNoTuan;return f?u.default.reject({isHold:!0}):(f=!0,new u.default(function(e,u){if(!t)return f=!1,void u();var d={client_id:100,sku_id:t,tuan_id:r||0,active_id:i||0,nickname:n||"",headUrl:s||"",isCpsNoTuan:c||0,orderId:0,jointype:0,platform:l.ENV.isQQXCX?11:l.ENV.isPingouXcx?9:4,callback:"getTuanStatusCb",app_id:getApp().appId||0};a&&(d.isNewerSingleTuan=a);var m=o.default.JD.cookie.get("item_orderchannel");m&&(m=JSON.parse(m)).cubeinvite&&m.cubeinvite.value&&(d=Object.assign(d,{from:"cubeinvite_"+m.cubeinvite.value})),p.pingouTuanStatus(d).then(function(t){0==t.iRet?(f=!1,e(t)):(f=!1,u({}))}).catch(function(e){var t=e.code,i=e.message;f=!1,u({code:t,message:i})})}))},exports.getNewerTuanSwitch=function(){return p.getNewerTuanSwitch().then(function(e){return"1"==((0,l.getProp)(e,"data.0")||{}).riskSwitch})},exports.initSuit=function(e){var t={promoteArray:[],promotePacks:[]};return p.suitInfo({skuId:e.skuId,jdCategory:e.jdCategory}).then(function(i){var r=i;if(!r||!r.suit||200!=r.suit.status||!r.suit.data)return t;var n=(e.curSelectedText||"").split("，"),s={name:"优惠套装",title:"",content:[]},u=[],o=0,a={type:0,sku:e.skuId,name:e.skuName,num:1,img:(0,l.getProp)(e,"focusImages.0")||"",choose:n.join(" "),link:"",finalPrice:e.jdPrice},c=r.suit.data.packList,d={},p={},f={},m=[],h={},v={};if(!c||!c.length)return t;for(var g=0,k=c.length;g<k;g++)if(1!=(p=c[g]).suitType&&(p.packPrice=p.packPrice||{},f={},m=[],d=p.poolList,o=Math.max(o,p.baseSuitDiscount),f.reid=p.packId,f.price=p.packPromotionPrice.toFixed(2),f.dis=p.baseSuitDiscount.toFixed(2),f.mprice=(p.baseSuitDiscount+p.packPromotionPrice).toFixed(2),f.item=[a],!(f.dis<=0||f.price<=0||f.mprice<=0))){m.push(p.packId),m.push(e.skuId);for(var j=d.length,y=0;y<j;y++)if(1==(h=d[y]||{}).selectState){var I=(h.colorList||[]).filter(function(e){return e&&e.skuId}),S=I.length;if(!(S<1)){v=I[0],m.push(v.skuId),v.imgUrl="https://img14.360buyimg.com/n4/"+v.skuPicUrl;for(var b,P=[],N=0,x=h.saleNames.length;N<x;N++)b=h.saleNames[N],P.push(v[b]);f.item.push({type:1,sku:v.skuId,link:"",name:v.skuName,choose:P.join(" "),img:v.imgUrl,num:h.num,finalPrice:v.finalPrice,canChoose:S>1})}}f.cartid=m.join("_"),u.push(f)}return u.length<=0?t:(s.title="该商品有"+u.length+"款优惠套装",s.content=u,t.promoteArray=[s],t.promotePacks=r.suit.data,t)}).catch(function(e){return t})},exports.verifyAuth=function(){return p.verifyAuthUser().then(function(e){return-1==e.retcode?u.default.reject({message:"系统错误"}):1!=e.status&&0==e.retcode||2==e.retcode||4==e.retcode?n().then(function(t){return 0==t.retcode&&(/^https:/.test(t.redirect)?e.url=t.redirect:/^http:/.test(t.redirect)?e.url=t.redirect.replace(/^http:/,"https:"):e.url="https:"+t.redirect),u.default.resolve(e)}).catch(function(t){return u.default.resolve(e)}):u.default.resolve(e)})},exports.verifyAuthUrl=n;var u=t(require("../../../../../libs/promise.min.js")),o=t(require("../../../../../common/wxcontext.js")),a=e(require("../../../../../common/login/loginv1")),c=require("../../../../../common/userinfo_wqvue"),d=e(require("../../../../../common/localStorage.js")),l=require("../util/util.js"),p=e(require("../model/base-model.js")),f=!1;
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/handler/action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/handler/handleGoldRepData.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){try{var t=[];if(e&&e.length>0)return e.forEach(function(e){e&&Object.keys(e)&&Object.keys(e).forEach(function(o){o&&t.push(e[o])})}),{touchstone_expids:t}}catch(e){console.error(e)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.handleGoldRepData=e,exports.default={handleGoldRepData:e};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/handler/handleGoldRepData.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/handler/organize.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){var n={index:[],text:[],skuList:[]};return(arguments.length>1&&void 0!==arguments[1]?arguments[1]:[]).forEach(function(u){u.buttons&&u.buttons.forEach(function(u,o){(u.skuList&&u.skuList.findIndex(function(n){return n==t}))>-1&&(n.index.push(o),n.text.push(u.text),n.skuList.push(u.skuList))})}),n}function n(t){return t&&t.length?1==t.length?t[0]:t.reduce(function(t,n){var u=new Set(n);return t.filter(function(t){return u.has(t)})}):[]}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getCurrentSelect=t,exports.getChoosedSku=function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],u=[];n.forEach(function(n,o){n.buttons&&n.buttons.forEach(function(n){n.text==t[o]&&(u=u.concat(n.skuList))})});var o={};u.forEach(function(t){o[t]?o[t]+=1:o[t]=1});for(var e in o)if(o[e]==n.length)return e},exports.getPropSkuMap=function(){var n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u={};return n[0]&&n[0].buttons&&n[0].buttons.forEach(function(o){o&&o.skuList&&o.skuList.forEach(function(o){var e=t(o,n).text;u[e.join("，")]=o})}),u},exports.handlePropsDisabled=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],u=arguments[1];t.forEach(function(o,e){var i=[];u&&u.skuList&&u.skuList.forEach(function(t,n){n!=e&&i.push(t)});var r=n(i);o.buttons&&o.buttons.map(function(o,i){1==t.length?o.disabled=!1:u.index[e]==i?o.disabled=!1:n([r,o.skuList]).length>0?o.disabled=!1:o.disabled=!0})})},exports.getIsTuanOfFriend=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(1!=t.length)return!1;var n=t[0]||{},u=n.tuanId,o=n.activeId,e=getCurrentPages(),i=e[e.length-1];if(i&&i.$query){var r=i.$query,s=r.activeid,a=r.tuanid;if(s&&a&&(""+s).trim()==o&&(""+a).trim()==u)return!0}return!1},exports.formatCoupons=function(t){var n=t[0],u=void 0,o=["京券","东券","运费券"];if(u=211==n.labelTxt||212==n.labelTxt?"京享礼金券":2===n.couponKind||3===n.couponKind?"店铺"+o[n.couponType]:o[n.couponType],"3"==n.couponStyle){if(n.discountValue&&n.discountValue.info&&n.discountValue.info.length)return n.discountValue.info.length>1?n.discountValue.info.sort(function(t,n){return t.discountp-n.discountp}).map(function(t){return t.discountp}).join("/")+"折":"满"+n.discountValue.info[0].quota+"享"+n.discountValue.info[0].discountp+"折"}else{if(n.quotaYuan>0&&2!=n.couponType)return"满"+n.quotaYuan+"减"+n.discountYuan;if(0==n.quotaYuan||2==n.couponType)return n.discountYuan+"元"+u}return""};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/handler/organize.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/handler/user-info-action.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:521194460,t={isDefault:!1,isPerfect:!1,isBind:!1,isSwitch:!1,url:""};return o.queryPinStatus(e).then(function(e){if(e&&0===e.errcode){var n=e.state;t.isDefault=1===n||2===n,t.isPerfect=1===n,t.isBind=2===n||4===n,t.isSwitch=3===n&&1===e.defaultFlag,t.url=e.url,t.json=e}return t}).catch(function(e){var t=e.code,n=e.message;return i.default.reject({code:t,message:n})})}function s(e,t){return o.switchPin({expectPin:(0,a.base64encode)(encodeURIComponent(e)),rurl:t}).then(function(e){return 0==e.retcode?i.default.resolve({code:0,message:"切换成功"}):i.default.reject({code:e.retcode,message:e.errmsg})}).catch(function(e){var t=e.code,n=e.message;return i.default.reject({code:t,message:n})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getPinStatus=n,exports.checkPinStatus=function(e){var t=e.loginText||"您当前登录的是临时账号，为了您的资产安全，请先登录京东账号",o=e.switchText||"您当前登录的是临时账号，为了您的资产安全，先切换至您的京东账号",a=e.sceneId||(r.ENV.isPingouXcx?"711394781":"521194460"),l=e.pageUrl||"/pages/item/detail/detail",f=e.skuId,d=e.instance||this;return new i.default(function(e,i){n().then(function(n){var m=n.json,g=void 0===m?{}:m;1==g.defaultFlag?1==g.state||2==g.state||4==g.state?c.default.showModal({title:"温馨提示",content:t,showCancel:!0,confirmText:"去登录",confirmColor:"#E93B3D",success:function(e){e.confirm&&(0,r.gotoUrl)(d,{url:"/pages/my_pages/accountv2/index",params:{returnUrl:encodeURIComponent("/pages/item/detail/detail?sku="+f),sceneid:a,ptag:(r.ENV.isPingouXcx,"138268.6.21"),navBackType:"navigateBack"}})},fail:function(){i({status:!1})}}):3==g.state&&c.default.showModal({title:"温馨提示",content:o,showCancel:!0,confirmText:"去切换",confirmColor:"#E93B3D",success:function(t){if(t.confirm){var n=g.pinList.find(function(e){return 0==e.defaultFlag}),i=n?n.pin:"";s(i,l+"?sku="+f).then(function(t){e({status:!0,pin:i})}).catch(function(e){u.show({icon:"none",content:e&&e.message||"切换失败，请稍后重试",page:d})})}},fail:function(){i({status:!1})}}):e({status:!0,pin:g.pin||""})}).catch(function(e){i({status:!1,message:e.message||""})})})};var i=t(require("../../../../../libs/promise.min.js")),o=e(require("../model/base-model.js")),a=require("../../../../../common/base64/base64"),r=require("../util/util.js"),c=t(require("../../../../../common/wxcontext")),u=e(require("../../../../../common/toast/toast.js"));
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/handler/user-info-action.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/model/base-model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){return(0,c.default)({api:"awardcoupon",param:{seqno:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"},{reportHook:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.retcode,r=e.msg,n=void 0===r?"":r;return n=n.replace(",","，"),{code:t,message:n}}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})}function r(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o=this,a=arguments[1],u=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],i=[],c=[],l=[];e.forEach(function(e){var t=e.roleId,r=e.encryptedKey,n=e.token,o=e.activeName,a=e.level,u=e.from,d=e.couponValue;if(o&&a)i.push({active:o,level:a,couponkey:r,couponKey:r,token:n});else if("butie"==u)l.push({seqno:r,couponValue:d});else{try{""!=n&&void 0!=n&&null!=n||(g.umpHelper.pageViewReport(g.umpHelper.pageIds.detailViewed,{pageQuery:{ruleId:1*t,couponKey:r,token:n},message:"主接口下发的roleId、encryptedKey、token参数有空值"}),console.log("主接口下发的roleId、encryptedKey、token参数有空值"))}catch(e){}""==n||void 0==n||null==n||c.push({ruleid:1*t,couponkey:r,ruleId:1*t,couponKey:r,token:n})}});var f=[],p={success:!1,successList:[],failList:[]};return i.length||c.length?f.push(n({activeinfo:i,couponinfo:c,skuid:a})):f.push(s.default.resolve()),l.length&&f.push(t(l[0].seqno)),s.default.all(f).then(function(t){var n=d(t,2),i=n[0],c=(i=void 0===i?{}:i).body,s=n[1];if(u&&(c&&2==c.ret||s&&2==s.retcode))return h.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){console.log("登陆态打通方法执行了"),r(e,a,!1),o._refreshPage()});if(c){var f=c.ret,m=c.coupon,g=void 0===m?[]:m,v=c.active,y=void 0===v?[]:v;p.success=0===f,g.forEach(function(t){var r=0===t.ret;e.forEach(function(e,n){e.encryptedKey===t.couponkey&&p[r?"successList":"failList"].push({desc:e.couponValue,index:n})})}),y.forEach(function(t){var r=0===t.ret&&t.bingolevel>0;e.forEach(function(e,n){e.encryptedKey===t.couponkey&&p[r?"successList":"failList"].push({desc:e.couponValue,index:n})})})}return s&&(p.success=p.success||0==s.retcode,p[p.success?"successList":"failList"].push({desc:l[0].couponValue,index:0})),p},function(e){e.code,e.msg;return s.default.resolve(p)})}function n(e){var t=e.activeinfo,r=e.couponinfo,n=e.skuid,o={url:p.apiUrlMap.obtainfterDiscountCoupons,method:"POST",data:{source:"shangxiang",ispg:1,skuid:n,activeinfo:JSON.stringify(t),couponinfo:JSON.stringify(r),isPg:1,skuId:n,activeInfo:JSON.stringify(t),couponInfo:JSON.stringify(r)},channel:"http-direct"};return m.default.drawAfterDiscountCoupons&&(o.ump={bizId:m.default.BIZ_ID_WQVUE,opId:m.default.drawAfterDiscountCoupons}),(0,v.request)(o)}function o(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩")}function a(e){var t={channel:4,methods:"suitv2",sku:e.skuId,cat:(e.jdCategory||[]).slice(0,3).join(","),area:(0,f.getAddress)().areaId};return new s.default(function(e,r){b.request.get({url:p.apiUrlMap.suitInfo,data:t,channel:"http-direct"}).then(function(t){var r=t.body;t.header;e(r);try{(0,C.umpBiz)({bizid:3001,operation:20,result:r&&r.code,message:"商详v3旧suitInfo接口上报：code="+(r&&r.code)},10,!1)}catch(e){console.error(e)}}).catch(function(e){var t=e.code,n=e.msg;r({code:t,msg:n}),(0,C.umpBiz)({bizid:3001,operation:20,result:t,message:"商详v3旧suitInfo接口上报：code="+t},10,!1)})})}function u(e){var t={channel:4,methods:"suitv2",sku:e.skuId,cat:(e.jdCategory||[]).slice(0,3).join(","),area:(0,f.getAddress)().areaId};return(0,c.default)({api:"suitInfo",param:t}).then(function(e){var t=e.body;try{(0,C.umpBiz)({bizid:3001,operation:21,result:t&&t.code,message:"商详v3新suitInfo接口上报：code="+(t&&t.code)},10,!1)}catch(e){console.error(e)}return t},function(e){var t=e.code,r=e.msg;s.default.reject({code:t,msg:r}),(0,C.umpBiz)({bizid:3001,operation:21,result:t,message:"商详v3新suitInfo接口上报：code="+t},10,!1)})}Object.defineProperty(exports,"__esModule",{value:!0});var i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},d=function(){function e(e,t){var r=[],n=!0,o=!1,a=void 0;try{for(var u,i=e[Symbol.iterator]();!(n=(u=i.next()).done)&&(r.push(u.value),!t||r.length!==t);n=!0);}catch(e){o=!0,a=e}finally{try{!n&&i.return&&i.return()}finally{if(o)throw a}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.getItemInfo=function(){arguments.length>0&&void 0!==arguments[0]&&arguments[0];return},exports.itemAddFav=function(e,t){return(0,c.default)({api:"itemAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,skuId:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.itemDelFav=function(e,t){return(0,c.default)({api:"itemDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{commId:e,skuId:e,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.activeDraw=function(e){var t=e.active,r=e.level;return(0,c.default)({api:"activeDraw",isNeedLogin:!0,returnCode:"ret",loginCode:"2",param:{ext:"hj:x",active:t,level:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.obtainFreeCoupon=function(e){var t=e.sceneid,r=e.key,n=e.roleid,o=e.roleId;return(0,c.default)({api:"obtainFreeCoupon",isNeedLogin:!0,returnCode:"code",loginCode:"600",param:{hj:"x",scene:t,key:r,roleid:n,roleId:o,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.jxNewerActiveDraw=function(e){var t=e.active,r=e.level;return(0,c.default)({api:"jxNewerActiveDraw",isNeedLogin:!0,returnCode:"retcode",loginCode:"2",param:{source:"shangxiang",active:t,level:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.obtainjxAppCoupon=function(e){var t=e.active,r=e.level;return(0,c.default)({api:"obtainjxAppCoupon",param:{active:t,level:r,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"retcode",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.awardcoupon=t,exports.batchDrawCoupons=r,exports.obtainfterDiscountCoupons=n,exports.verifyAuthUser=function(){return(0,c.default)({api:"verifyAuthUser",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{callback:"verifyAuth"}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.verifyAuthUrl=function(){return(0,c.default)({api:"verifyAuthUrl",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{scene:"weixin",bussinessType:"535",rurl:"/pages/item/detail/detail"}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.switchPin=function(e){var t=e.expectPin,r=e.rurl;return(0,c.default)({api:"switchPin",isNeedLogin:!0,returnCode:"retcode",loginCode:"13",param:{expectPin:t,fromtype:"x",sceneid:"521392394",atk:9,rurl:r,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.queryPinStatus=function(e){return(0,c.default)({api:"queryPinStatus",param:{source:l.ENV.isWxEnv?"2":"1",sceneid:e}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.guessYouLikeNew=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,c.default)({api:"guessYouLikeJd",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.usedWareRecommend=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.source=e.source||"WQ",(0,c.default)({api:"usedWareRecommend",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.specificInfo=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,c.default)({api:"specificInfo",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.addCart=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=(new Date).getTime(),(0,c.default)({api:"addCart",returnCode:"errId",loginCode:"13",param:e}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.addCardList=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,c.default)({api:"addCardList",noOtherParam:!0,isNeedLogin:!0,noToken:!0,param:e},{},!0).then(function(e){return e.body.success?s.default.resolve(!0):s.default.reject("添加失败，请稍后再试")},function(e){e.code;var t=e.msg;return s.default.reject(t)})},exports.getPpmsData=function(e){var t=null,r=/^(https*:){0,1}\/\/storage.360buyimg.com\/static-common\/xcx_ppms\/ppms.pagev(\d+)\.json$/i;return p.apiUrlMap[e]&&r.test(p.apiUrlMap[e])&&(t="showPageData"+p.apiUrlMap[e].match(r)[2]),(0,c.default)({api:e,param:{call:t||e+"_Cb"}},{reportHook:function(t){return t.data&&t.data.length?{code:0}:{code:-1,message:"getPpmsData error"+e}}}).then(function(e){var t=e.body;return s.default.resolve(t.data)})},exports.shopAddFav=function(e,t){return(0,c.default)({api:"shopAddFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,shopId:t,callback:"shopAddFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.shopDelFav=function(e,t){return(0,c.default)({api:"shopDelFav",isNeedLogin:!0,returnCode:"iRet",loginCode:"9999",param:{venderId:e,shopId:t,callback:"shopDelFav",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getCommentList=function(e,t,r,n,a,u){var i={version:"v2",sku:r,page:t+1,pagesize:10,sorttype:9==e?6:5,tenantCode:"jgminise",bizModeClientType:"WxMiniProgram",callback:"getCommentList"};return u&&Object.assign(i,{bbtf:u}),void 0!==e&&9!=e&&Object.assign(i,{score:e}),n&&Object.assign(i,{rid:n}),a&&Object.assign(i,{skucomment:1}),(0,c.default)({api:"getCommentList",param:i}).then(function(e){var t=e&&e.body||{};if("0"===t.errcode){var r={};if((t=t.result||{}).productCommentSummary&&t.comments){r.productCommentSummary=t.productCommentSummary;for(var n=[],a=0,u=t.comments.length;a<u;++a){var i=t.comments[a];i.content=o(i.content),n.push(i)}return r.comments=n,t.hotCommentTagStatistics&&(r.hotCommentTagStatistics=t.hotCommentTagStatistics),r.maxPage=t.maxPage,r}console.log("commentCallback Error:"+t),s.default.reject({code:-1,msg:"评论拉取失败"})}else console.log("commentCallback Error:"+t),s.default.reject({code:-1,msg:"评论拉取失败"})},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getFoldCommentList=function(e,t,r,n,o){var a={version:"v2",fold:1,sku:r,page:t+1,pagesize:10,score:e,tenantCode:"jgminise",bizModeClientType:"WxMiniProgram",callback:"getFoldCommentList"};return o&&Object.assign(a,{bbtf:o}),n&&Object.assign(a,{skucomment:1}),(0,c.default)({api:"getCommentList",param:a}).then(function(e){return e.body.result},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.pingouTuanStatus=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return e.t=Math.random(),(0,c.default)({api:"pingouTuanStatus",param:e,isNeedLogin:!0,returnCode:"iRet",loginCode:"2"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.jxLiveTuanStatus=function(e){var t=getCurrentPages()||[],r=((t[t.length-1]||{}).$query||{}).liveMSTuanId,n=void 0===r?"":r,o=(0,f.gUserData)()||{},a=o.wxAvatarUrl,u=o.avatarUrl,i=o.nickName,d=o.wxNickName,p={api:"jxLiveTuanStatus",param:{skuid:e,tuanid:n,headurl:a||u||"https://img12.360buyimg.com/img/s61x61_jfs/t1/102037/37/18162/13875/5e90412dEfdc5a301/95f4cea8639f36ab.png",nickname:d||i||"游客",platform:l.ENV.isPingouXcx?9:4,t:Math.random()},isNeedLogin:!0,returnCode:"ret",loginCode:1003};return j.systemInfo&&"qq"==j.systemInfo.AppPlatform&&(p.platform=11),(0,c.default)(p).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getNewerTuanSwitch=function(){return(0,c.default)({api:"getNewerTuanSwitch"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.commonRequest=function(e){var t=e.api,r=e.param;return(0,c.default)({api:t,param:r}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.addFamilyList=function(e){return(0,c.default)({api:"addFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.removeFamilyList=function(e){return(0,c.default)({api:"removeFamilyList",param:{skuId:e,t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errcode",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.createTuan=function(e){var t=e.skuId,r=e.activeId,n=e.venderId;return(0,c.default)({api:"createTuan",param:{skuId:t,activeId:r,venderId:n,callback:"gotoTuanCB",t:(new Date).getTime()},isNeedLogin:!0,returnCode:"errno",loginCode:"13"}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getRecommendDaojiaSku=function(e){var t=(0,f.getAddress)(),r=t.coordinate,n=t.areaId,o=r.split(","),a=n.split("_");if(o.length<2||!e)return s.default.reject();var u={longitude:o[0],latitude:o[1],upc:e};return a.length>=2&&(u.cityId=n),(0,c.default)({api:"getRecommendDaojiaSku",param:u}).then(function(e){var t=e.body;return 0==t.errcode?t.result||{}:{}},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.newSuitInfo=u,exports.suitInfo=function(e){var t=e.skuId,r=e.jdCategory;return new s.default(function(e,n){(0,y.globalConfigGet)().catch(function(){}).then(function(o){var i=o.item,d=(void 0===i?{}:i).switchs;if("1"===(void 0===d?{}:d).isNewSuitInfo)return console.log("新套装接口"),void u({skuId:t,jdCategory:r}).then(e).catch(n);console.log("老套装接口"),a({skuId:t,jdCategory:r}).then(e).catch(n)})})},exports.getNearLocShop=function(e,t,r){return(0,c.default)({api:"getNearLocShop",param:{shopgroupid:e,longitude:t,latitude:r}}).then(function(e){var t=e.body;if(0==t.errcode&&t.data&&t.data[0]){var r=t.data[0];return{locationid:r.addOneCode&&r.addSecCode?r.addOneCode+"-"+r.addSecCode+"-"+(r.addCode||0):"",id:r.storeId,name:r.storeName,addr:r.storeAddress,phone:r.phone}}return{}},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getShopListById=function(e){var t=e.venderid,r=e.shopgroupid,n=e.page,o=e.addressid,a=e.level;return(0,c.default)({api:"getShopListById",param:{venderid:t,shopgroupid:r,page:n,pagesize:10,addressid:o,level:a,callback:"getShopListById"}}).then(function(e){var t=e.body;if(0==t.errcode)return t.data},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.shopMemberCard=function(e){return(0,c.default)({api:"shopMemberCard",param:{brandId:e}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getCustomUrl=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,r=arguments[2]||{},n=r.svcplus,o=void 0===n?[]:n,a=r.ycServices,u=void 0===a?[]:a,i=r.extServices,d=void 0===i?[]:i;return(0,c.default)({api:"getCustomUrl",param:{skuId:e,skuNum:t,areaid:(0,f.getAddress)().areaId,ycServiceId:u.map(function(e){return e.sku}).join(","),ybServiceId:d.map(function(e){return e.sku}).join(","),homeServiceId:o.map(function(e){return e.sku}).join(","),client:2,t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.getWantuanShareId=function(e,t){return(0,c.default)({api:"getWantuanShareId",isNeedLogin:!0,returnCode:"code",loginCode:"99",param:{skuId:e,activityId:t,biz:"item",t:(new Date).getTime()}}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.itemIsReserved=function(e){var t={api:"itemIsReserved",param:{skuId:e,t:Math.random()},isNeedLogin:!0,returnCode:"retCode",loginCode:"13"};return(0,c.default)(t).then(function(e){var t=e.body,r=(void 0===t?{}:t).reData,n=void 0===r?[]:r;return!(!n[0]||!n[0].isyuyue)},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})},exports.commentAskFloor=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=i({clientType:getApp().webpSupport?"pg_android":"pg_apple",locationId:(0,f.getAddress)().areaId},e);return(0,c.default)({api:"getCommentAskFloor",param:t}).then(function(e){return e.body},function(e){var t=e.code,r=e.msg;return s.default.reject({code:t,msg:r})})};var c=e(require("./fetch.js")),s=e(require("../../../../../libs/promise.min.js")),l=require("../util/util.js"),f=require("../../../../../common/userinfo_wqvue"),p=(e(require("../../../../../common/wxcontext.js")),require("../../constants/api.js")),m=e(require("../../constants/ump-config")),g=require("../../../common/constants/ump-helper"),v=require("./request"),h=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}(require("../../../../../common/login/loginv1")),y=require("../../../../../common/global_config.js"),b=require("../../../../../common/request/request.js"),C=require("../../../../../common/fe_report/usability.js"),j=getApp();
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/model/base-model.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/model/fetch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e){var r=e.api,o=e.apiUrl,t=e.param,n=e.otherOpt,i=void 0===n?{}:n,d=e.encoding,p=e.dataType,c=e.expire,l=e.noToken,s={url:o||a.apiUrlMap[r],data:t,dataType:p||"",expire:c,noToken:l};return d&&(s.encoding=d),u.default[r]&&(s.ump={bizId:u.default.BIZ_ID_WQVUE,opId:u.default[r],errBizId:u.default.BIZ_ID_WQVUE,errOpId:2e3+u.default[r]}),s.ump&&i&&i.reportHook&&(s.ump.reportHook=i.reportHook),"suitInfo"===r&&(s.channel="http-direct"),s}function o(e,r){var o=u.default[e];if(!o||!u.default.BIZ_ID)return!1;(0,p.umpBiz)({bizid:u.default.BIZ_ID,operation:"skuLayerInfo"==e?"51":o,result:r,message:"商详v3"+e+"接口上报：code="+r})}function t(e,a){var u=e.api,p=e.apiUrl,l=e.param,s=void 0===l?{}:l,f=e.dataType,g=e.encoding,m=e.isNeedLogin,v=void 0!==m&&m,h=e.dontLoginBefore,I=void 0!==h&&h,_=e.loginFailContinue,y=void 0!==_&&_,q=e.returnCode,L=void 0===q?"errCode":q,b=e.loginCode,k=void 0===b?"13":b,O=e.expire,T=void 0!==O&&O,B=e.noToken,C=void 0!==B&&B,x=e.noOtherParam,P=void 0!==x&&x,U=v&&!I?i.getLoginPromise():d.default.resolve({}),j=r({api:u,apiUrl:p,param:s,otherOpt:a,encoding:g,dataType:f,expire:T,noToken:C,noOtherParam:P});return U.then(function(){return n.request.get(j).then(function(e){var r=e.body,n=e.header,d={body:r,header:n};if(v&&(0,c.getProp)(r,L)==k)return y?i.doLogin().then(function(){return t({api:u,param:s,isNeedLogin:!1},a,!0)}).catch(function(){return t({api:u,param:s,isNeedLogin:!1},a)}):i.doLogin().then(function(){return t({api:u,param:s,isNeedLogin:!1},a)});var p=!1;return["errCode","errcode","retCode","retcode","ret","errId","iRet","ret_code","resultCode","code"].some(function(e){r&&void 0!==r[e]&&(o(u,r[e]),p=!0)}),p||o(u,0),d})}).catch(function(e){var r=e.code,o=e.message;return console.log(u+"接口获取失败，code:"+r+"，msg:"+o),d.default.reject({code:r,msg:o})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=t;var n=require("./request"),i=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(r[o]=e[o]);return r.default=e,r}(require("../../../../../common/login/loginv1")),a=require("../../constants/api"),d=e(require("../../../../../libs/promise.min")),u=e(require("../../constants/ump-config")),p=require("../../../../../common/fe_report/usability.js"),c=require("../util/util.js");
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/model/fetch.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/model/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],r=/https:\/\/?([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,6}/,o=e.url.replace(r,""),i=d.FUCTIONID_MAP[o]&&d.PSIGN_APPID[d.FUCTIONID_MAP[o].functionId];if(!(y.interfaceList.indexOf(o)>-1))return(0,s.request)(e,t);if(d.FUCTIONID_MAP[o]){var c=d.baseApi+o;"/recommend"===o&&(c=d.baseNewApi+o);var I=void 0,b={platform:2,source:"wxaitem",detailVersion:2,referer:I=getApp()&&getApp().detail_referer?getApp().detail_referer:"",uuid:(0,l.checkVisitKey)()};if("/commodity/comment/getcommentlist"!==o)for(var _ in e.data){var x=e.data;switch(_){case"sku":b.skuId=x[_];break;case"areaid":b.locationId=x[_];break;case"skutype":b.skuType=x[_];break;case"ispinggou":b.isPg=x[_];break;case"device_type":b.deviceType=x[_];break;case"client":b.clientType=x[_];break;default:b[_]=x[_]}}else for(var S in e.data){var P=e.data;b[S]=P[S]}var T={url:c,data:{appid:i?"wx_item_new":"wx_mp_item",loginType:11,client:wx.getSystemInfoSync().platform,clientVersion:wx.getSystemInfoSync().version,osVersion:wx.getSystemInfoSync().system,screen:wx.getSystemInfoSync().screenHeight+","+wx.getSystemInfoSync().screenWidth,networkType:getApp().networkType||"",d_brand:wx.getSystemInfoSync().brand,d_model:wx.getSystemInfoSync().model,lang:wx.getSystemInfoSync().language,sdkVersion:wx.getSystemInfoSync().SDKVersion,openudid:u.default.JD.cookie.get("openid")||u.default.JD.cookie.get("wxapp_openid")||u.default.JD.cookie.get("open_id")||u.default.JD.cookie.get("sq_open_id"),uuid:(0,l.checkVisitKey)(),loginWQBiz:"golden-trade",xAPIScval2:getApp().appType||(0,g.getChannel)()||"wx"},channel:"http-direct"};d.EID.includes(d.FUCTIONID_MAP[o].functionId)&&(T.eidReport=!0),d.CLIENT_PAGEID.includes(d.FUCTIONID_MAP[o].functionId)&&(b.clientPageId=p.PAGEID),"string"==typeof d.FUCTIONID_MAP[o]?(T.data.functionId=d.FUCTIONID_MAP[o],T.data.body=JSON.stringify(b)):(T.data.functionId=d.FUCTIONID_MAP[o].functionId,"/itemv3/wxalayer"==o&&b.bizType&&1==b.bizType?T.data.body=JSON.stringify(a({},b,{templateId:"daojia_fp_01"})):T.data.body=JSON.stringify(a({},b,{templateId:d.FUCTIONID_MAP[o].templateId})));for(var v in e)"url"!==v&&"data"!==v&&"channel"!==v&&(T[v]=e[v]);return"/recommend"===o&&(T.data=a({},T.data,e.data),T.data.body={}),i?(0,f.default)({appId:i,params:T.data}).then(function(e){return T.data.h5st=e,n(T,t)}).catch(function(e){return(0,m.umpBiz)({bizid:"1507",operation:"304",result:0,message:"functionId="+T.data.functionId}),new Promise.reject(e)}):n(T,t,o)}if(d.ROUTER_MAP[o]){var h=d.ROUTER_MAP[o],w=a({},e);return w.url=h,w.channel="http-direct",new Promise(function(n,r){return(0,s.request)(w,t).then(function(e){return n(e)}).catch(function(r){return n((0,s.request)(e,t))})})}console.log(o,"不存在灰度接口，请检查ducc配置")}function n(e,t,n){return new Promise(function(r,o){return(0,s.request)(e,t).then(function(o){"19"===o.header["x-api-wl-message"]||"19"===o.header["X-API-WL-Message"]?c.login.getLoginPromise(c.LOGIN_OPTIONS).then(function(n){r((0,s.request)(e,t))}).catch(function(e){console.log("登录态失效,重试失败"),r(o)}):r("/commodity/comment/getcommentlist"===n&&o.body&&"11016"===o.body.errcode?(0,s.request)(e,t):"/itemv3/wxadraw"===n?o:o)}).catch(function(e){o(e)})})}function r(e,t,n){"function"==typeof t&&(n=t);var r={};return"object"===(void 0===t?"undefined":i(t))?Object.assign(r,{data:t},{url:e}):"string"==typeof e?Object.assign(r,{url:e}):Object.assign(r,e),{options:r,cb:n}}function o(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"GET";return function(n,o,i){var a=r(n,o,i),s=a.options,c=a.cb;return s.method=e,t(s,c)}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.del=exports.put=exports.post=exports.get=exports.request=void 0;var i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},s=require("../../../../../common/request/request"),c=require("../../grayscale/index"),u=e(require("../../../../../common/wxcontext.js")),d=require("../../grayscale/const"),p=require("../../constants/stream-constants"),f=e(require("../util/PSign")),l=require("../../../../../common/visitkey"),y=require("../../constants/interface-list"),m=require("../../../../../common/fe_report/usability"),g=require("../util/getChannle");t.get=o("GET"),t.post=o("POST"),t.put=o("PUT"),t.del=o("DELETE"),exports.request=t;exports.get=o("GET"),exports.post=o("POST"),exports.put=o("PUT"),exports.del=o("DELETE");
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/model/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/share/card-share-pg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,n){var r=J=t,o=r.cover,i=r.isPingou,a=r.type;X=i&&a,Y=J.priceLabel,wx.createSelectorQuery().select("#canvas-drawer").fields({node:!0,size:!0}).exec(function(t){if(!(t&&t.length&&t[0]&&t[0].node))return n&&n();if(N=t[0].node,!(D=N.getContext("2d"))||!y)return n&&n();var r=J,i=r.bgImg,a=r.cardBtnImg,u=[(0,T.loadImageByUrl)((0,T.getImg10)(i||k)),(0,T.loadImageByUrl)((0,T.getImg10)(o[0],420,420)),(0,T.loadImageByUrl)((0,T.getImg10)(a))];Promise.all(u).then(function(r){var o=p(r,3),i=o[0],a=o[1],u=o[2];if(!(i&&a&&u))return console.log("商详：生成分享卡片失败"),n&&n();N.width=t[0].width*H,N.height=t[0].height*H,D.scale(H,H),e({bgImg:i,coverImg:a,buttonImg:u},function(t){J.success&&J.success(t),console.log("商详：生成分享卡片成功",t),D.scale(1/H,1/H),n&&n()})})})}function e(t,e){var u=t.bgImg,f=t.coverImg,l=t.buttonImg,c=J,h=c.width,d=c.height,g=c.btnTxt,s={left:15,top:108,width:210,height:210,radius:[8,0,0,8]};X==B.JRBP?(s.top=130,s.width=190,s.height=190):X==B.BYBT&&(s.top=107);var p={top:s.top,left:s.left+s.width,width:X==B.JRBP?200:190,height:s.height,fxTop:s.top+(X==B.JRBP?92:103)},m={btnTxt:g,left:p.left+parseInt((390-s.width-136)/2),top:263,width:136,height:40};n().then(function(){return r(u)}).then(function(){return o(f,s)}).then(function(){return i(p)}).then(function(){return a(l,m)}).then(function(){return setTimeout(function(){(0,T.printCanvas2d)(N,{width:h,height:d,scale:H},e)},500)}).catch(function(t){})}function n(){var t=J,e=t.width,n=t.height;return(0,m.drawRect)(D,{width:e,height:n,background:"#ffffff"})}function r(t){var e=J,n=e.width,r=e.height;return(0,m.drawImage)(D,N,{url:t,width:n,height:r,radius:[8,8,8,8]})}function o(t,e){var n=e.left,r=void 0===n?15:n,o=e.top,i=void 0===o?108:o,a=e.width,u=void 0===a?210:a,f=e.height,l=void 0===f?210:f,c=e.radius,h=void 0===c?[8,0,0,8]:c;return(0,m.drawImage)(D,N,{url:t,left:r,top:i,width:u,height:l,radius:h})}function i(t){var e=J,n=e.fxPrice,r=e.redPrice,o=e.grayPrice,i=e.activeLeftTime;return new Promise(function(e,a){switch(X){case B.BYBT:l(r,s({},t,{fontSize:60,lineHeight:60,paddingTop:35})).then(function(){return e()});break;case B.YYXR:f(o).then(function(){return u(r,{top:230,fontSize:80,lineHeight:80,offsetTop:4})}).then(function(){return e()});break;case B.XSGF:c(i).then(function(){return d(o)}).then(function(){return g(o,(0,x.minus)(o,r)+"")}).then(function(){return e()});break;case B.XSQF:c(i).then(function(){return d(o)}).then(function(){return g(r,n,!0)}).then(function(){return e()});break;case B.XRQF:d(o).then(function(){return g(r,n,!0)}).then(function(){return e()});break;case B.JRBP:h(i).then(function(){return l(r,s({},t,{fontSize:60,lineHeight:60,paddingTop:35}))}).then(function(){return e()});break;default:u(r,{top:205}).then(function(){return e()})}})}function a(t,e){var n=e||{},r=n.colorTxt,o=void 0===r?I:r,i=n.btnTxt,a=void 0===i?"":i,u=n.left,f=void 0===u?247:u,l=n.top,c=void 0===l?263:l,h=n.width,d=void 0===h?136:h,g=n.height,s=void 0===g?40:g;if(a)return new Promise(function(t,e){(0,m.drawImage)(D,N,{url:(0,T.getImg10)("https://img12.360buyimg.com/img/s272x80_jfs/t1/133832/22/18127/4848/5fc5b6a3Ecd5358d5/e4425d03d26b4b20.png"),left:f,top:c,width:d,height:s}).then(function(){return(0,m.drawText)(D,{color:o,fontFamily:"JDZH-Regular",fontSize:24,lineHeight:28,fontWeight:"bold",textAlign:"center",left:f+d/2,top:c+28,content:a})}).then(function(){return t()})});var p=1*(P+(A-136)/2).toFixed(2);return(0,m.drawImage)(D,N,{url:t,left:p,top:263,width:136,height:40})}function u(t,e){var n={top:e&&e.top?e.top:176},r=e&&e.markFontSize?e.markFontSize:36,o=e&&e.fontSize?e.fontSize:60,i=e&&e.lineHeight?e.lineHeight:60,a=e&&e.offsetTop?e.offsetTop:2,u="";1*(u=Number.isNaN(parseFloat(t))?t:t<0?"暂无定价":parseFloat(t)+"")==1&&(u="1");if(u.length>4){var f=u.length-4;o-=6*f,i-=6*f,r=parseInt(.6*o,10)}D.font="normal "+r+"px/"+i+"px Arial";var l=D.measureText("¥").width;D.font="normal "+o+"px/"+i+"px Arial";var c=D.measureText(u).width;return n.left=1*(P+(A-(l+c))/2).toFixed(2),new Promise(function(t,e){(0,m.drawText)(D,{content:"¥",top:n.top,left:n.left+4,color:R,fontFamily:"Arial",fontWeight:"normal",fontSize:r,lineHeight:i}).then(function(){return(0,m.drawText)(D,{content:u,top:n.top+a,left:n.left+l+4,color:R,fontFamily:"Arial",fontWeight:"normal",fontSize:o,lineHeight:i})}).then(function(){t()})})}function f(t){var e=26,n=22;if(t.length>6){var r=t.length-6;e-=2*r,n-=2*r}D.font="normal "+e+"px/26px Arial";var o=D.measureText("¥"+t).width;D.font="normal "+n+"px/26px Arial";var i=D.measureText("补贴后").width,a=1*(P+(A-(o+i+3))/2).toFixed(2);return new Promise(function(r,i){(0,m.drawText)(D,{content:"¥"+t,top:150,left:a,color:z,fontFamily:"Arial",fontSize:e,lineHeight:26}).then(function(){return(0,m.drawRect)(D,{top:140,left:a+4,width:o-4,height:2,background:z})}).then(function(){return(0,m.drawText)(D,{content:"补贴后",top:148,left:a+o+3,color:z,fontSize:n,lineHeight:26})}).then(function(){return r()})})}function l(t,e){var n=e||{},r=n.top,o=void 0===r?130:r,i=n.left,a=void 0===i?201:i,u=n.width,f=void 0===u?200:u,l=n.paddingTop,c=void 0===l?65:l,h=n.color,d=void 0===h?"#FF3203":h,g=e||{},s=g.fontSize,p=void 0===s?36:s,w=g.lineHeight,x=void 0===w?48:w;if(t.length>4&&p>=60){var v=t.length-4;p-=6*v,x-=6*v}D.font="normal 24px/"+x+"px 'JDZH-Regular'";var T=D.measureText(Y).width;D.font="normal "+p+"px/"+x+"px 'JDZH-Regular'";var b=D.measureText(t).width,F=a+parseInt((f-T-b)/2);return new Promise(function(e,n){(0,m.drawText)(D,{content:Y,top:o+x+c,left:F,fontFamily:"JDZH-Regular",color:d,fontSize:24,lineHeight:x}).then(function(){return(0,m.drawText)(D,{content:t,top:o+x+c,left:F+T,fontFamily:"JDZH-Regular",color:d,fontSize:p,lineHeight:x})}).then(function(){return e()})})}function c(t){if(t&&!(t<=0)){var e=(0,v.getTimeDetail)(t);D.font="normal 24px/26px Arial";var n="距结束";e.days>0&&(n+=" "+e.days+"天");var r=D.measureText(n).width,o=D.measureText(e.hours).width+2,i=D.measureText(e.minutes).width+2,a=D.measureText(e.seconds).width+2,u=15+r+8+1,f=u+o+20+1,l=f+i+20+1;return new Promise(function(t,r){(0,m.drawText)(D,{content:n,top:90,left:15,color:I,fontSize:24,lineHeight:26}).then(function(){return(0,m.drawRect)(D,{top:67,left:u-3,width:o+4,height:26,radius:4,background:I})}).then(function(){return(0,m.drawText)(D,{content:e.hours,top:90,left:u,color:R,fontSize:24,lineHeight:26})}).then(function(){return(0,m.drawText)(D,{content:":",top:89,left:u+o+6,color:I,fontSize:24,lineHeight:26})}).then(function(){return(0,m.drawRect)(D,{top:67,left:f-3,width:i+4,height:26,radius:4,background:I})}).then(function(){return(0,m.drawText)(D,{content:e.minutes,top:90,left:f,color:R,fontSize:24,lineHeight:26})}).then(function(){return(0,m.drawText)(D,{content:":",top:89,left:f+i+6,color:I,fontSize:24,lineHeight:26})}).then(function(){return(0,m.drawRect)(D,{top:67,left:l-3,width:a+4,height:26,radius:4,background:I})}).then(function(){return(0,m.drawText)(D,{content:e.seconds,top:90,left:l,color:R,fontSize:24,lineHeight:26})}).then(function(){return t()})})}}function h(t,e){var n=t>=0?t:0,r=(0,v.getTimeDetail)(n),o=J.width,i=e||{},a=i.background,u=void 0===a?"rgba(0 , 0, 0, 0.3)":a,f=i.colorTxt,l=void 0===f?I:f,c=i.hh,h=void 0===c?"时":c,d=i.mm,g=void 0===d?"分":d,p=i.ss,w=void 0===p?"秒":p,x={fontFamily:"JDZH-Regular",fontSize:24,fontWeight:"bold",color:l},T={background:u,width:36,height:30,fill:!0,radius:[6,6,6,6]},b="距结束 ";r.days>0&&(b+=" "+r.days+"天"),D.font="bold 24px/26px JDZH-Regular";var F=D.measureText(b).width,y=D.measureText(h).width,S=D.measureText(g).width,H=w?D.measureText(w).width:0,R=F;R+=120,R+=4+y,R+=4+S;var z=((o-(R+=w?4+H:0))/2).toFixed(2)-2,A=z+F+4,P=A+36+4,k=P+y+4,B=k+36+4,N=B+S+4,X=N+36+4;return new Promise(function(t,e){(0,m.drawText)(D,s({},x,{content:b,top:105,left:z})).then(function(){return(0,m.drawRoundRect)(D,s({},T,{top:82,left:A}))}).then(function(){return(0,m.drawText)(D,s({},x,{content:r.hours,textAlign:"center",top:105,left:A+18}))}).then(function(){return(0,m.drawText)(D,s({},x,{content:h,top:105,left:P}))}).then(function(){return(0,m.drawRoundRect)(D,s({},T,{top:82,left:k}))}).then(function(){return(0,m.drawText)(D,s({},x,{content:r.minutes,textAlign:"center",top:105,left:k+18}))}).then(function(){return(0,m.drawText)(D,s({},x,{content:g,top:105,left:B}))}).then(function(){return(0,m.drawRoundRect)(D,s({},T,{top:82,left:N}))}).then(function(){return(0,m.drawText)(D,s({},x,{content:r.seconds,textAlign:"center",top:105,left:N+18}))}).then(function(){return(0,m.drawText)(D,s({},x,{content:w,top:105,left:X}))}).then(function(){return t()})})}function d(t){var e="",n=26,r=20;if((e=Number.isNaN(parseFloat(t))?t:t<0?"暂无定价":parseFloat(t)+"").length>7){var o=e.length-7;n-=2*o,r-=2*o}D.font="normal "+r+"px/26px Arial";var i=D.measureText("拼购价").width;D.font="normal "+n+"px/26px Arial";var a=D.measureText("¥"+e).width,u=1*(P+(A-(i+a))/2).toFixed(2);return new Promise(function(t,o){(0,m.drawText)(D,{content:"拼购价",top:148,left:u,color:z,fontFamily:"Arial",fontSize:r,lineHeight:26}).then(function(){return(0,m.drawText)(D,{content:"¥"+e,top:150,left:u+i,color:z,fontFamily:"Arial",fontSize:n,lineHeight:26})}).then(function(){return t()})})}function g(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments[2],r=0,o="",i=36,a=22,u=2,f=parseFloat(e.replace(/¥|￥/g,""));if(n)o="0",i=50,u=4;else{if((r=Number.isNaN(parseFloat(t))?t:parseFloat(t))<f)return;if((o=(0,x.minus)(r,f)+"").length>5){var l=o.length-5;i-=3*l,a-=2*l}}D.font="normal "+a+"px/36px Arial";var c=D.measureText("返后").width;D.font="normal "+(i-4)+"px/36px Arial";var h=D.measureText("¥").width;D.font="normal "+i+"px/36px Arial";var d=D.measureText(o).width,g=1*(P+(A-(c+h+d+3))/2).toFixed(2);return new Promise(function(t,e){(0,m.drawText)(D,{content:"返后",top:246,left:g,color:z,fontSize:a,lineHeight:36}).then(function(){return(0,m.drawText)(D,{content:"¥",top:250,left:g+c+3,color:R,fontFamily:"Arial",fontWeight:"normal",fontSize:i-4,lineHeight:36})}).then(function(){return(0,m.drawText)(D,{content:o,top:246+u,left:g+c+h,color:R,fontFamily:"Arial",fontWeight:"normal",fontSize:i,lineHeight:36})}).then(function(){return t()})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.initCardImage=void 0;var s=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},p=function(){function t(t,e){var n=[],r=!0,o=!1,i=void 0;try{for(var a,u=t[Symbol.iterator]();!(r=(a=u.next()).done)&&(n.push(a.value),!e||n.length!==e);r=!0);}catch(t){o=!0,i=t}finally{try{!r&&u.return&&u.return()}finally{if(o)throw i}}return n}return function(e,n){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),m=require("../../../../../common/canvas2d"),w=require("../../../../../common/utils"),x=require("../../../../../common/numberp.js"),v=require("../util/util"),T=require("./common.js"),b=getApp(),F=b.systemInfo.SDKVersion,y=(0,w.compareVersion)(F,"1.9.90")>=0,S=(0,w.compareVersion)(F,"2.9.0")>=0,H=b.systemInfo.pixelRatio,R="#FF4142",z="#666666",I="#FFFFFF",A=180,P=225,k="https://img10.360buyimg.com/img/s420x336_jfs/t1/141327/26/19559/50507/5fe1885fE3c3a1add/a1804187be8497ca.png",B={BYBT:5,YYXR2:2,YYXR3:3,XRQF:8,XSGF:4,XSQF:6,JRBP:1,GCZG:11},J=void 0,D=void 0,N=void 0,X=0,Y=void 0,j=function(e,n){S&&t(e,n)};exports.initCardImage=j=(0,w.throttle)(j,3e3,{trailing:!0}),exports.initCardImage=j;
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/share/card-share-pg.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/share/card-share-wantuan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,n){var r=p=t,i=r.cover,o=r.wantuanBgImg;wx.createSelectorQuery().select("#wantuan-canvas-drawer").fields({node:!0,size:!0}).exec(function(t){if(!(t&&t.length&&t[0]&&t[0].node))return n&&n();if(y=t[0].node,!(x=y.getContext("2d"))||!h)return n&&n();var r=[(0,l.loadImageByUrl)((0,l.getImg10)(o||"https://img10.360buyimg.com/img/s420x337_jfs/t1/120125/35/8851/65409/5f2bbd4dEac7dfc5c/98bbec3ea578ed46.png")),(0,l.loadImageByUrl)((0,l.getImg10)(i[0],420,420))];Promise.all(r).then(function(r){var i=a(r,2),o=i[0],u=i[1];if(!o||!u)return console.log("商详：万人团生成分享卡片失败"),p.wantuanFail&&p.wantuanFail(),n&&n();y.width=t[0].width*s,y.height=t[0].height*s,x.scale(s,s),e({bgImg:o,coverImg:u},function(t){console.log("商详：万人团生成分享卡片成功"),p.wantuanSuccess&&p.wantuanSuccess(t),x.scale(1/s,1/s),n&&n()})})})}function e(t,e){var a=t.bgImg,u=t.coverImg,c=p,f=c.width,d=c.height;n().then(function(){return r(a)}).then(function(){return i(u)}).then(function(){return o()}).then(function(){return setTimeout(function(){(0,l.printCanvas2d)(y,{width:f,height:d,scale:s},e)},500)})}function n(){var t=p,e=t.width,n=t.height;return(0,u.drawRect)(x,{width:e,height:n,background:"#ffffff"})}function r(t){var e=p,n=e.width,r=e.height;return(0,u.drawImage)(x,y,{url:t,width:n,height:r,radius:[8,8,8,8]})}function i(t){return(0,u.drawImage)(x,y,{url:t,left:15,top:108,width:160,height:160,radius:[8,0,0,8]})}function o(){var t=p.redPrice;return new Promise(function(e,n){var r="";1*(r=Number.isNaN(parseFloat(t))?t:t<0?"暂无定价":Number(t).toFixed(2))==1&&(r="1");x.font="normal 32px/50px Arial";var i=x.measureText("¥").width;x.font="normal 50px/50px Arial";var o=x.measureText(r).width,a=1*(v+(w-(i+o))/2).toFixed(2),c={content:"超值低价",top:178,color:"#666",fontFamily:"Arial",fontWeight:"bold",fontSize:28,lineHeight:28};x.font=c.fontWeight+" "+c.fontSize+"px/"+c.lineHeight+"px "+c.fontFamily;var l=x.measureText(c.content).width;c.left=1*(v+(w-l)/2).toFixed(2),(0,u.drawText)(x,c),(0,u.drawText)(x,{content:"¥",top:233,left:a+4,color:m,fontFamily:"Arial",fontWeight:"normal",fontSize:32,lineHeight:50}).then(function(){return(0,u.drawText)(x,{content:r,top:233,left:a+i+3,color:m,fontFamily:"Arial",fontWeight:"normal",fontSize:50,lineHeight:50})}).then(function(){e()})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.initCardImage=void 0;var a=function(){function t(t,e){var n=[],r=!0,i=!1,o=void 0;try{for(var a,u=t[Symbol.iterator]();!(r=(a=u.next()).done)&&(n.push(a.value),!e||n.length!==e);r=!0);}catch(t){i=!0,o=t}finally{try{!r&&u.return&&u.return()}finally{if(i)throw o}}return n}return function(e,n){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),u=require("../../../../../common/canvas2d"),c=require("../../../../../common/utils"),l=require("./common.js"),f=getApp(),d=f.systemInfo.SDKVersion,h=(0,c.compareVersion)(d,"1.9.90")>=0,g=(0,c.compareVersion)(d,"2.9.0")>=0,s=f.systemInfo.pixelRatio,m="#FF3203",w=231,v=175,p=void 0,x=void 0,y=void 0,I=function(e,n){g&&t(e,n)};exports.initCardImage=I=(0,c.throttle)(I,3e3,{trailing:!0}),exports.initCardImage=I;
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/share/card-share-wantuan.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/share/card-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){var n=H,r=n.cover,o=n.coupons,i=void 0===o?[]:o,u=r;wx.createSelectorQuery().select("#canvas-drawer").fields({node:!0,size:!0}).exec(function(n){return n&&n.length&&n[0]&&n[0].node?(R=n[0].node,(N=R.getContext("2d"))&&T?(i.length&&(j=(0,v.formatCoupons)(i)),C=!!j,void Promise.all([(0,x.loadImageByUrl)((0,x.getImg10)(u[0],420,420)),(0,x.loadImageByUrl)((0,x.getImg10)("https://img10.360buyimg.com/img/s172x80_jfs/t1/100059/35/14062/10746/5e6223d0E65f18685/7cbd362d26a81d0f.png")),(0,x.loadImageByUrl)((0,x.getImg10)("https://img10.360buyimg.com/img/s123x41_jfs/t1/105260/22/14228/1145/5e622066Eb6ad588c/2ea3086e13d3c93d.png"))]).then(function(r){var o=s(r,3),i=o[0],u=o[1],f=o[2];if(!i||!u)return console.log("商详：生成分享卡片失败"),t&&t();R.width=n[0].width*A,R.height=n[0].height*A,N.scale(A,A),e(i,u,f,function(e){H.success&&H.success(e),console.log("商详：生成分享卡片成功"),N.scale(1/A,1/A),t&&t()})})):t&&t()):t&&t()})}function e(t,e,u,f){var a=H,l=a.width,c=a.height,h=H,d=h.redPrice,s=h.grayPrice;(0,m.drawRect)(N,{width:l,height:c,background:"#ffffff"}).then(function(){return(0,m.drawRoundRect)(N,{top:20,left:10,width:400,height:300,radius:[0,0,30,8],fill:!0,background:"#ffffff",shadow:[0,4,8,"rgba(0,0,0,0.05)"]})}).then(function(){return n(t)}).then(function(){return r(e)}).then(function(){return o(d,s)}).then(function(){return C?i(u):Promise.resolve()}).then(function(){return(0,x.printCanvas2d)(R,{width:l,height:c,scale:A},f)})}function n(t){return(0,m.drawImage)(N,R,{url:t,top:20,left:100,width:220,height:220})}function r(t){var e=H.activeLeftTime,n=292,r="";return e&&(r=d(e)),r&&(n-=15),new Promise(function(e,o){(0,m.drawRoundRect)(N,{top:240,left:10,width:400,height:80,radius:[0,0,30,8],fill:!0,background:"rgba(242,20,12,0.04)"}).then(function(){return(0,m.drawImage)(N,R,{url:t,left:238,top:240,width:172,height:80})}).then(function(){return(0,m.drawText)(N,{content:"立即购买",top:n,left:280,color:z,fontSize:24,lineHeight:24})}).then(function(){if(r){N.font="normal 16px/20px Arial";var t=238+(172-N.measureText(r).width)/2;return(0,m.drawText)(N,{content:r,top:n+25,left:t,color:z,fontSize:16,lineHeight:20})}return Promise.resolve()}).then(function(){return e()})})}function o(t,e){var n=H.fxLabel,r={top:295,left:25},o=[],i=!1,u=!1,f="",a=0;Number.isNaN(parseFloat(t))?(o=[t],i=!0):t<0?(o=["暂无定价"],i=!0):o=Number(t).toFixed(2).split("."),n&&!i&&(f=n,r.left-=5,e&&!Number.isNaN(e)&&e>0&&(r.top-=12,u=!0)),f&&(N.font="normal 18px/48px Arial",a=N.measureText(f).width),N.font="normal 22px/48px Arial";var l=i?0:N.measureText("¥").width;N.font="normal 36px/48px Arial";var c=N.measureText(o[0]).width+r.left+a+l,h="";return new Promise(function(t,n){var d=Promise.resolve();i||(d=new Promise(function(t,e){(0,m.drawText)(N,{content:f,top:r.top,left:r.left,color:S,fontSize:18,lineHeight:48}).then(function(){return(0,m.drawText)(N,{content:"¥",top:r.top,left:r.left+a,color:S,fontSize:22,lineHeight:48})}).then(function(){return t()})})),d.then(function(){return(0,m.drawText)(N,{content:o[0],top:r.top+2,left:r.left+a+l,color:S,fontSize:36,lineHeight:48})}).then(function(){return o[1]?(h="."+o[1],(0,m.drawText)(N,{content:h,top:r.top+2,left:c,color:I,fontSize:22,lineHeight:48})):Promise.resolve()}).then(function(){if(u){N.font="normal 18px/20px Arial";var t=N.measureText("¥"+e).width;return new Promise(function(n,o){(0,m.drawText)(N,{content:"¥"+e,top:r.top+22,left:r.left,color:F,fontFamily:"Arial",fontSize:18,lineHeight:20}).then(function(){return(0,m.drawRect)(N,{top:r.top+14,left:r.left+4,width:t-4,height:2,background:F})}).then(function(){return n()})})}return Promise.resolve()}).then(function(){return t()})})}function i(t){var e=20,n=20;N.font="normal "+e+"px/"+n+"px Arial";var r=N.measureText(j).width;if(r>115){var o=Math.ceil((r-115)/10);e-=o+1,n-=o+1,N.font="normal "+e+"px/"+n+"px Arial",r=N.measureText(j).width}var i=8+(123-(r+8))/2;return new Promise(function(r,o){(0,m.drawImage)(N,R,{url:t,top:30,left:5,width:123,height:41}).then(function(){return(0,m.drawText)(N,{content:j,top:57,left:i,color:"#543213",fontSize:e,lineHeight:n,fontFamily:"Arial"})}).then(function(){return r()})})}function u(t){var e=H,n=e.cover,r=e.coupons,o=void 0===r?[]:r,i=n;wx.createSelectorQuery().select("#canvas-drawer").fields({node:!0,size:!0}).exec(function(e){if(!(e&&e.length&&e[0]&&e[0].node))return t&&t();if(R=e[0].node,!(N=R.getContext("2d"))||!T)return t&&t();1===i.length&&i.push(i[0]),o.length&&(0,v.formatCoupons)(o),C=!!j;var n=i[0];if(!n)return console.log("商详：生成分享卡片失败"),t&&t();R.width=e[0].width*A,R.height=e[0].height*A,N.scale(A,A),f(n,function(e){H.success&&H.success(e),console.log("商详：生成分享卡片成功"),N.scale(1/A,1/A),t&&t()})})}function f(t,e){var n=H,r=n.bgImg,o=n.width,i=n.height;(0,m.drawRect)(N,{width:o,height:i,background:"#ffffff"}).then(function(){return a(r)}).then(function(){return l(t)}).then(function(){return c()}).then(function(){return h()}).then(function(){return(0,x.printCanvas2d)(R,{width:o,height:i,scale:A},e)})}function a(t){return new Promise(function(e,n){(0,m.drawImage)(N,R,{url:t,top:0,width:420,height:76,radius:[0,0,0,0]}).then(function(){return e()})})}function l(t){var e=[8,8,8,8],n={width:240,height:240};return new Promise(function(r,o){(0,m.drawImage)(N,R,{url:t,top:86,width:n.width,height:n.height,radius:e}).then(function(){return r()})})}function c(){var t=H,e=t.redPrice,n=t.grayPrice,r=t.fxLabel,o={top:180,left:255},i=44,u=[],f=!1,a=(u=Number.isNaN(parseFloat(e))?[e]:e<0?["暂无定价"]:Number(e).toFixed(2).split("."))[0];if("暂无定价"==a&&(f=!0,i=28),a.length>4){var l=a.length-4;i-=5*l+3}N.font="normal 24px/30px Arial";var c=N.measureText("¥").width;N.font="normal "+i+"px/48px Arial";var h=N.measureText(a).width,d=c+h,s="";return new Promise(function(t,e){(0,m.drawText)(N,{content:f?"":"¥",top:o.top,left:o.left,color:I,fontFamily:"Arial",fontWeight:"bold",fontSize:24,lineHeight:30}).then(function(){return(0,m.drawText)(N,{content:a,top:o.top,left:o.left+c,color:I,fontFamily:"Arial",fontWeight:"bold",fontSize:i,lineHeight:48})}).then(function(){return u[1]?(s="."+u[1],(0,m.drawText)(N,{content:s,top:o.top,left:o.left+d,color:I,fontFamily:"Arial",fontWeight:"bold",fontSize:24,lineHeight:30})):Promise.resolve()}).then(function(){return r?new Promise(function(t,e){(0,m.drawText)(N,{content:r,top:o.top-60,left:o.left,color:"#262626",fontSize:22,lineHeight:26}).then(function(){return t()})}):Promise.resolve()}).then(function(){if(n&&"暂无定价"!=n){var t=24;if(n.length>10){var e=n.length-10;t-=2*e}N.font="normal "+t+"px/"+t+"px Arial";var r=N.measureText("¥"+n).width;return new Promise(function(e,i){(0,m.drawText)(N,{content:"¥"+n,top:o.top+45,left:o.left,color:F,fontFamily:"Arial",fontSize:t,lineHeight:t}).then(function(){return(0,m.drawRect)(N,{top:o.top+35,left:o.left+4,width:r-4,height:2,background:F})}).then(function(){return e()})})}return Promise.resolve()}).then(function(){return t()})})}function h(){return new Promise(function(t,e){(0,m.drawRoundRect)(N,{top:262,left:255,width:160,height:64,radius:[32,32,32,32],fill:!0,background:I}).then(function(){return(0,m.drawText)(N,{content:"立即购买",top:302,left:335,color:z,fontSize:24,lineHeight:24,textAlign:"center"})}).then(function(){return t()})})}function d(t){var e=[0,0,0,0,0,0,0,0],n=1*t;if(n>0){var r=n/86400%99|0,o=n/3600%24|0,i=n/60%60|0,u=n%60|0;e[0]=r/10|0,e[1]=r%10,e[2]=o/10|0,e[3]=o%10,e[4]=i/10|0,e[5]=i%10,e[6]=u/10|0,e[7]=u%10}if(e[0]>0||e[1]>0){var f=new Date;return f.setTime(parseInt(g.getServerTime())+parseInt(1e3*t)),f.getMonth()+1+"月"+f.getDate()+"日 "+f.getHours()+"时结束"}return""+e[2]+e[3]+"时:"+e[4]+e[5]+"分:"+e[6]+e[7]+"秒结束"}Object.defineProperty(exports,"__esModule",{value:!0}),exports.initCardImage=void 0;var s=function(){function t(t,e){var n=[],r=!0,o=!1,i=void 0;try{for(var u,f=t[Symbol.iterator]();!(r=(u=f.next()).done)&&(n.push(u.value),!e||n.length!==e);r=!0);}catch(t){o=!0,i=t}finally{try{!r&&f.return&&f.return()}finally{if(o)throw i}}return n}return function(e,n){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),g=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../../common/fe_helper.js")),m=require("../../../../../common/canvas2d"),p=require("../../../../../common/utils"),w=require("../util/util.js"),x=require("./common.js"),v=require("../handler/organize.js"),b=getApp(),y=b.systemInfo.SDKVersion,T=(0,p.compareVersion)(y,"1.9.90")>=0,P=(0,p.compareVersion)(y,"2.9.0")>=0,A=b.systemInfo.pixelRatio,I="#E93B3D",S="#F2270C",z="#FFFFFF",F="#B1B1B1",H=void 0,N=void 0,R=void 0,C=!1,j="",k=function(e,n){H=e,P&&(w.ENV.isPingouXcx?t(n):u(n))};exports.initCardImage=k=(0,p.throttle)(k,3e3,{trailing:!0}),exports.initCardImage=k;
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/share/card-share.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/share/common.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.drawImage=exports.drawRoundRect=exports.getImg10=exports.loadImageByUrl=exports.printCanvas2d=exports.printCanvas=void 0;var e=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../../common/wxcontext.js")),t=require("../../../../../common/utils");exports.printCanvas=function(t,o,i){e.default.canvasToTempFilePath({canvasId:t,complete:function(e){o&&o(e.tempFilePath)}},i)},exports.printCanvas2d=function(t,o,i){e.default.canvasToTempFilePath({canvas:t,width:o.width*o.scale,height:o.height*o.scale,destWidth:o.width*o.scale,destHeight:o.height*o.scale,complete:function(e){i&&i(e.tempFilePath)}})},exports.loadImageByUrl=function(t){return new Promise(function(o,i){e.default.downloadFile({url:t,success:function(e){o(e.tempFilePath||"")},fail:function(e){o("")}})})},exports.getImg10=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",o=arguments[1],i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:o,a=/\/\/(img\d+\.360buyimg\.com|m\.360buyimg\.com)\//,r=void 0;return o&&(r=(0,t.getImg)(r,o,i)),r=e.replace(a,"//img10.360buyimg.com/").replace(".webp","")},exports.drawRoundRect=function(e,t){var o=t.top,i=void 0===o?0:o,a=t.left,r=void 0===a?0:a,n=t.width,d=void 0===n?0:n,l=t.height,c=void 0===l?0:l,s=t.color,u=void 0===s?"#333333":s,v=t.background,h=void 0===v?"#ffffff":v,p=t.lineWidth,m=void 0===p?1:p,f=t.fill,g=void 0!==f&&f,P=t.radius,T=void 0===P?[0,0,0,0]:P;e.save(),e.beginPath(),e.arc(r+T[0],i+T[0],T[0],Math.PI,1.5*Math.PI),e.moveTo(r+T[0],i),e.lineTo(r+d-T[1],i),e.arc(r+d-T[1],i+T[1],T[1],1.5*Math.PI,2*Math.PI),e.lineTo(r+d,i+c-T[2]),e.arc(r+d-T[2],i+c-T[2],T[2],0,.5*Math.PI),e.lineTo(r+T[3],i+c),e.arc(r+T[3],i+c-T[3],T[3],.5*Math.PI,Math.PI),e.lineTo(r,i+T[0]),g?(e.setFillStyle(h),e.fill()):(e.setLineWidth(m),e.setStrokeStyle(u),e.stroke()),e.closePath(),e.clip(),e.restore()},exports.drawImage=function(e,t){var o=t.url,i=t.top,a=void 0===i?0:i,r=t.left,n=void 0===r?0:r,d=t.width,l=void 0===d?200:d,c=t.height,s=void 0===c?200:c,u=t.radius,v=void 0!==u&&u,h=t.radiusInfo,p=void 0===h?[]:h;e.save(),v&&(e.beginPath(),e.moveTo(n,a+p[0]),e.lineTo(n,a+s-p[3]),e.quadraticCurveTo(n,a+s,n+p[3],a+s),e.lineTo(n+l-p[2],a+s),e.quadraticCurveTo(n+l,a+s,n+l,a+s-p[2]),e.lineTo(n+l,a+p[1]),e.quadraticCurveTo(n+l,a,n+l-p[1],a),e.lineTo(n+p[0],a),e.quadraticCurveTo(n,a,n,a+p[0]),e.closePath(),e.clip()),e.drawImage(o,n,a,l,s),e.restore()};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/share/common.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/util/PSign.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var n=e(require("@legos/js-security-jdxcx/index.js")),t=require("../../../../../common/fe_report/usability"),i=e(require("./sha256"));exports.default=function(e){var o=e.appId,u=e.params,r=void 0===u?{}:u,s=new n.default({appId:o,debug:!1,preRequest:!1,onSign:function(e){var n=e.code;(0,t.umpBiz)({bizid:"1507",operation:"303",result:n,message:"functionId="+r.functionId})},onRequestTokenRemotely:function(e){e.code,e.message},onRequestToken:function(e){e.code,e.message}}),d={};return d.functionId=r.functionId,d.appid=r.appid,d.clientVersion=r.clientVersion,d.client=r.client,d.body=r.body&&(0,i.default)(r.body).toString(),new Promise(function(e,n){return s.sign(d).then(function(n){e(n.h5st),!n.h5st&&(0,t.umpBiz)({bizid:"1507",operation:"304",result:0,message:"functionId="+r.functionId})}).catch(function(e){n(e),(0,t.umpBiz)({bizid:"1507",operation:"304",result:0,message:"functionId="+r.functionId})})})};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/util/PSign.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/util/getChannle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getChannel=void 0;var e=require("../../../../../common/fe_report/usability.js");exports.getChannel=function(){var a=void 0;return wx.getSystemInfo({success:function(s){var r=s.host;if(r&&r.appId)switch(r.appId){case"wxf0a80d0ac2e82aa7":a="qq";break;case"wx4706a9fcbbca10f2":a="qywx";break;case"wx64f9cf5b17af074d":a="qqbrowser";break;case"wx64b7714cflf64585":default:a="wx"}(0,e.umpBiz)({bizid:"3001",operation:"216",result:0,message:"appType="+a},10,!1),console.log("apptype",a,s)}}),!a&&(0,e.umpBiz)({bizid:"3001",operation:"216",result:1,message:"appType为空"},10,!1),a};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/util/getChannle.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/util/gold_wxReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};!function(n,t){if("object"==("undefined"==typeof exports?"undefined":e(exports))&&"object"==("undefined"==typeof module?"undefined":e(module)))module.exports=t();else if("function"==typeof define&&define.amd)define([],t);else{var o=t();for(var r in o)("object"==("undefined"==typeof exports?"undefined":e(exports))?exports:n)[r]=o[r]}}(void 0,function(){return function(n){function t(e){if(o[e])return o[e].exports;var r=o[e]={i:e,l:!1,exports:{}};return n[e].call(r.exports,r,r.exports,t),r.l=!0,r.exports}var o={};return t.m=n,t.c=o,t.d=function(e,n,o){t.o(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:o})},t.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},t.t=function(n,o){if(1&o&&(n=t(n)),8&o)return n;if(4&o&&"object"==(void 0===n?"undefined":e(n))&&n&&n.__esModule)return n;var r=Object.create(null);if(t.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:n}),2&o&&"string"!=typeof n)for(var i in n)t.d(r,i,function(e){return n[e]}.bind(null,i));return r},t.n=function(e){var n=e&&e.__esModule?function(){return e.default}:function(){return e};return t.d(n,"a",n),n},t.o=function(e,n){return Object.prototype.hasOwnProperty.call(e,n)},t.p="",t(t.s=0)}([function(e,n,t){var o=void 0;Object.defineProperty(n,"__esModule",{value:!0}),n.exposure=n.click=n.pv=n.init=void 0;var r=function(e,n){if(n){if(e){if(e instanceof Object)return JSON.stringify(Object.assign(Object.assign({},e),n));try{var t=JSON.parse(e);if(t&&t instanceof Object)return JSON.stringify(Object.assign(Object.assign({},t),n))}catch(e){}return Object.keys(n).forEach(function(t){var o=n[t];e+=o instanceof Object?"_"+JSON.stringify(o):"_"+o}),e}return JSON.stringify(n)}return e&&e instanceof Object?JSON.stringify(e):e||""},i=function(e){o=e};n.init=i;var c=function(){o||console.warn("error: goldWxReport sdk not init！！！")},u=function(e,n){try{e.pparam=r(e.pparam,n),console.log("gold-wx-pv",e)}catch(e){console.warn("gold-wx-pv error",e)}o&&o.pv(e),c()};n.pv=u;var f=function(e,n){try{e.eparam=r(e.eparam,n),console.log("gold-wx-click",e)}catch(e){console.log("gold-wx-click error",e)}o&&o.click(e),c()};n.click=f;var l=function(e,n){try{e.eparam=r(e.eparam,n),console.log("gold-wx-exposure",e)}catch(e){console.log("gold-wx-exposure error",e)}o&&o.exposure(e),c()};n.exposure=l,n.default={init:i,pv:u,click:f,exposure:l}}]).default});
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/util/gold_wxReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/util/sha256.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r){function n(r,n){var t=(65535&r)+(65535&n);return(r>>16)+(n>>16)+(t>>16)<<16|65535&t}function t(r,n){return r>>>n|r<<32-n}function e(r,n){return r>>>n}function o(r,n,t){return r&n^~r&t}function u(r,n,t){return r&n^r&t^n&t}function f(r){return t(r,2)^t(r,13)^t(r,22)}function a(r){return t(r,6)^t(r,11)^t(r,25)}function i(r){return t(r,7)^t(r,18)^e(r,3)}function c(r){return t(r,17)^t(r,19)^e(r,10)}var h=8,C=0;return r=function(r){r=r.replace(/\r\n/g,"\n");for(var n="",t=0;t<r.length;t++){var e=r.charCodeAt(t);e<128?n+=String.fromCharCode(e):e>127&&e<2048?(n+=String.fromCharCode(e>>6|192),n+=String.fromCharCode(63&e|128)):(n+=String.fromCharCode(e>>12|224),n+=String.fromCharCode(e>>6&63|128),n+=String.fromCharCode(63&e|128))}return n}(r),function(r){for(var n=C?"0123456789ABCDEF":"0123456789abcdef",t="",e=0;e<4*r.length;e++)t+=n.charAt(r[e>>2]>>8*(3-e%4)+4&15)+n.charAt(r[e>>2]>>8*(3-e%4)&15);return t}(function(r,t){var e,h,C,d,g,v,l,A,m=new Array(1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298),S=new Array(1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225),s=new Array(64),y=void 0,p=void 0;r[t>>5]|=128<<24-t%32,r[15+(t+64>>9<<4)]=t;for(var w=0;w<r.length;w+=16){e=S[0],h=S[1],C=S[2],d=S[3],g=S[4],v=S[5],l=S[6],A=S[7];for(var b=0;b<64;b++)s[b]=b<16?r[b+w]:n(n(n(c(s[b-2]),s[b-7]),i(s[b-15])),s[b-16]),y=n(n(n(n(A,a(g)),o(g,v,l)),m[b]),s[b]),p=n(f(e),u(e,h,C)),A=l,l=v,v=g,g=n(d,y),d=C,C=h,h=e,e=n(y,p);S[0]=n(e,S[0]),S[1]=n(h,S[1]),S[2]=n(C,S[2]),S[3]=n(d,S[3]),S[4]=n(g,S[4]),S[5]=n(v,S[5]),S[6]=n(l,S[6]),S[7]=n(A,S[7])}return S}(function(r){for(var n=Array(),t=(1<<h)-1,e=0;e<r.length*h;e+=h)n[e>>5]|=(r.charCodeAt(e/h)&t)<<24-e%32;return n}(r),r.length*h))};
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/util/sha256.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/util/track-link.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};!function(o,n){"object"==("undefined"==typeof exports?"undefined":e(exports))&&"undefined"!=typeof module?module.exports=n():"function"==typeof define&&define.amd?define(n):(o="undefined"!=typeof globalThis?globalThis:o||self).trackLink=n()}(void 0,function(){function e(o,n){try{!function(o,n){var t="linkTrack",r="LinkTrackPost";o&&(o.channel&&(t=o.channel),o.actionType&&(r=o.actionType));var a=getCurrentPages();console.log("[track link]get pages",a);var i=null;if(!a.length)return i&&clearTimeout(i),void(i=setTimeout(function(){e(o,n)},1500));var p=a.length,s=a[p-1],c=a[p-2],l=c&&c.route,u=c&&c.options,g=c&&c.pageParams,f="";console.log("[track link]page_previous_path:%s, page_previous_options:%o, page Params:%o,",l,u,g),[{param_url:"url",wv_paths_reg:/pages\/h5(\/_wv)?/},{param_url:"url",wv_paths_reg:/pages\/pay_new\/pages\/webview\/index/},{param_url:"wbUrl",wv_paths_reg:/pages\/order_taro\/pages\/webview\/index/}].map(function(e){var o=e.param_url,n=e.wv_paths_reg;n.test(l)&&(u&&(f=u[o]),console.log("[track link]webview ",o,n,f),!f&&g&&(f=g[o]))});var _=wx.getLaunchOptionsSync();console.log("[track link]get launch Option",_);var v=_.referrerInfo,d=_.scene,y="";v&&v.appId&&(y=v.appId);var m=getApp()||{};console.log("[track link]get app instance",m);var k=m.systemInfo,w=m.version,h={page_current_path:s&&s.route,page_previous_path:l,page_previous_webview_url:f,page_referrer_appid:y,page_current_options:s&&s.options,page_previous_options:u,page_preview_webview_params:g,pages_limit_4:a.slice(-4).map(function(e){return e.route}).reverse(),wxapp_scene:d,wxapp_version:w,launchOption:_,systemInfo:k};n&&Object.assign(h,n),Object.keys(h).forEach(function(e){h[e]=JSON.stringify(h[e])}),console.log("[track link]navigator",navigator);var b=JSON.stringify({channel:t,actionType:r,sdkVersion:"0.1.1",useragent:navigator&&navigator.userAgent,objJson:JSON.stringify(h)}),x="https://api.m.jd.com/client.action?appid=m_core&functionId=data_reportData_m&t="+Date.now();wx.request({url:x,method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:{body:b},success:function(e){console.log("[track link]request succ.res:",e)},fail:function(e){console.log("[track link]request succ.e: ",e)}})}(o,n)}catch(e){console.error("[track link]error. error: ",e)}}return e});
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/util/track-link.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/common/js/util/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function r(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"navigateTo",o=arguments.length>3&&void 0!==arguments[3]&&arguments[3],n=r;if(t.cb&&t.cb(),t.params&&t.params.ptag&&(h.reportClick(t.params.ptag,t.params.ptagExtra||{}),delete t.params.ptag),t.url&&t.url.indexOf("pages/pay/index/index")>-1){t.params||(t.params={}),t.params.sourcefrom||(t.params.sourcefrom="detail");var i=getCurrentPages(),a=i[i.length-1];a&&a._favorablerate>0&&(t.params.favorablerate=a._favorablerate)}e.$goto(t.url,t.params,{method:n,skipSwitchUrl:o})}function o(e,t){var r="";try{r=(t||"").replace(/{#(\w+)#}/g,function(t,r){return 0===e[r]?"0":e[r]||""})}catch(e){console.warn("jsonToTpl fail"+t)}return r}Object.defineProperty(exports,"__esModule",{value:!0}),exports.getEventDataset=exports.onceObserveIn=exports.onceObserveOut=exports.ENV=exports.reporter=exports.goldReport=exports.ZwReport=void 0;var n=function(){function e(e,t){var r=[],o=!0,n=!1,i=void 0;try{for(var a,c=e[Symbol.iterator]();!(o=(a=c.next()).done)&&(r.push(a.value),!t||r.length!==t);o=!0);}catch(e){n=!0,i=e}finally{try{!o&&c.return&&c.return()}finally{if(n)throw i}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};exports.addZero=function(e,t){for(var r=0,o=t-(e+"").length;r<o;r++)e="0"+e;return e+""},exports.gotoUrl=r,exports.getScrollTop=function(){var e=c.default.createSelectorQuery();return new u.default(function(t,r){e.selectViewport().scrollOffset(function(e){e?t(e.scrollTop):r()}).exec()})},exports.remainTime=function(e){var t=e,r=function(e){return(1*e<10?"0":"")+e},o=e%60;e=(e-o)/60,o=r(o);var n=e%60;e=(e-n)/60,n=r(n);var i=e%24;e=(e-i)/24,i=r(i);var a=e;return a>0&&(a=r(a)),{day:a,hour:i,min:n,sec:o,limit:t}},exports.getTimeDetail=function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(e<=0)return{days:"00",hours:"00",minutes:"00",seconds:"00",hundredMilliseconds:"0"};var r=t?1e3:1,o=Math.floor(e/(86400*r)),n=e-3600*o*24*r,i=("0"+Math.floor(n/(3600*r))).slice(-2),a=n-3600*i*r,c=("0"+Math.floor(a/(60*r))).slice(-2),s=a-60*c*r,l=("0"+Math.floor(s/r)).slice(-2),u=s-l*r;return{days:o,hours:i,minutes:c,seconds:l,hundredMilliseconds:("0"+Math.floor(u/100)).slice(-1)}},exports.getGray=function(e){e=e||0;var t=c.default.JD.cookie.get("visitkey")||"0",r=c.default.JD.cookie.get("wq_uin"),o=c.default.JD.cookie.get("pin");return r&&~" 455641804 3930618783 4702487425 4068428191 5881223 707062524 3978935903 4702487425 3934950771 4612271440 4154686945 3982814220 3932689101 707062524 4783700082 19511709003 ".indexOf(" "+r+" ")||o&&~" domonmy2002 nathenever 克什米尔inn ethanpi wdNebtbibiNQNwj honghui2724 7548408-86490653 limeivivian herizonyan s1845754433990530 jd_45bafb42d1d58 598941952 349991516_m 63670516-41431690 citrixcai allen616li wy112358132134 189656068-571334 532964875 jd_7b8f8fe3cc2de ".indexOf(" "+o+" ")||parseInt(t.substr(-2),10)<e},exports.htmlDecodeByRegExp=function(e){if(0==e.length)return"";var t=e.replace(/&amp;/g,"&");return t=t.replace(/&lt;/g,"<"),t=t.replace(/&gt;/g,">"),t=t.replace(/&nbsp;/g," "),t=t.replace(/&#39;/g,"'"),t=t.replace(/&quot;/g,'"'),t=t.replace(/&hellip;/g,"..."),t=t.replace(/&ldquo;/g,'"'),t=t.replace(/&rdquo;/g,'"'),t=t.replace(/&cap;/g,"∩"),t=t.replace(/&middot;/g,"·"),t=t.replace(/&deg;/g,"°")},exports.delHtmlTag=function(e){return"string"==typeof e?e.replace(/<[^>]+>/g," "):""},exports.validImgUrl=function(e){var t=/^(http:|https:)?\/\//i;return e&&t.test(e)?e:""},exports.createURL=function(e,t){var r=[];for(var o in t)r.push(o+"="+encodeURIComponent(t[o]));return e+(e.indexOf("?")>-1?"&":"?")+r.join("&")},exports.getProp=function(e,t){if(!e||!t)return e;for(var r=t.split("."),o=e,n="",i=0;i<r.length;i++)if(n=r[i],!(o=o[n]))return o;return o},exports.nextTick=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100;wx.nextTick?wx.nextTick(e):setTimeout(e,t)},exports.getClientInfo=function(){var e={windowWidth:arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,windowHeight:arguments.length>1&&void 0!==arguments[1]?arguments[1]:0};if("function"==typeof getApp){var t=getApp().systemInfo||e;e.windowWidth=t.windowWidth,e.windowHeight=t.windowHeight}return e},exports.jsonToTpl=o,exports.jsonToTplArr=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",r=[];try{var n=/{#(\w+)#}/g;r=t.split(/({#\w+#})/).filter(function(e){return e}).map(function(t){if(t){var r=0,i=t;return n.test(t)&&(r=1,i=o(e,t)),{type:r,text:i}}})}catch(e){console.warn("jsonToTpl fail"+t)}return r},exports.goBack=function(e){var t=(arguments.length>1&&void 0!==arguments[1]?arguments[1]:{}).delta,o=void 0===t?1:t;(getCurrentPages()||[]).length>1?c.default.navigateBack({delta:o}):e&&r(e,{url:s.getHomePage()})},exports.dottingTest=function(e,t){if(e){if(!t){var r=getCurrentPages()||[];if(!(t=r[r.length-1]))return}var o=p.getServerTime();t._keyTime?console.log("【商详v3】"+e+"，距上一流程耗时"+(o-t._keyTime)+"ms"):console.log("【商详v3】"+e),t._keyTime=o}},exports.object2style=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Object.entries(e).map(function(e){var t=n(e,2);return t[0]+":"+t[1]}).join(";")},exports.rpxToPx=function(e){return e*y/750};var c=t(require("../../../../../common/wxcontext")),s=e(require("../../../../../config-api.js")),l=t(require("../../../../../api/Ptag/report_manager_wqvue")),u=t(require("../../../../../libs/promise.min.js")),p=e(require("../../../../../common/fe_helper.js")),d=t(require("../../../../../api/JDReport/JDReport")),f=t(require("./gold_wxReport")),g=d.default.init(),v=a({},g,{exposure:function(e){console.log("子午线exposure埋点----",e,e.eid),g.exposure(a({pageId:"W_jdgwxcx_productdetail"},e))},pv:function(e){console.log("子午线pv埋点----",e),g.pv(a({pageId:"W_jdgwxcx_productdetail"},e))},click:function(e){console.log("子午线点击埋点----",e,e.eid),g.click(a({pageId:"W_jdgwxcx_productdetail"},e))}});exports.ZwReport=v,f.default.init(g);var x={exposure:function(e,t){console.log("棱镜sdk exposure埋点----",e,t),f.default.exposure(a({pageId:"W_jdgwxcx_productdetail"},e),t)},pv:function(e,t){console.log("棱镜sdk pv埋点----",e,t),f.default.pv(a({pageId:"W_jdgwxcx_productdetail"},e),t)},click:function(e,t){console.log("棱镜sdk 点击埋点----",e,t),f.default.click(a({pageId:"W_jdgwxcx_productdetail"},e),t)}};exports.goldReport=x;var h=exports.reporter={pvExtraData:{sku_id:"",item_type:"",jd_active_flag:""},extraData:{sku_id:"",item_type:"",jd_active_flag:""},setPvExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.pvExtraData,e)},setExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};Object.assign(this.extraData,e)},reportDetailPV:function(e,t,r,o,n){var i=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{};try{i=Object.assign({},this.pvExtraData,this.extraData,i),l.default.addDetailPagePv(e,t,r,o,n,i)}catch(e){console.error("PV上报报错了~~"+e)}},reportExposure:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];try{t=Object.assign({},this.extraData,t),r?l.default.addPtagExposure(e,t):setTimeout(function(){l.default.addPtagExposure(e,t)},200)}catch(e){console.error("曝光上报报错了~~"+e)}},reportClick:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};try{t=Object.assign({},this.extraData,t),l.default.addPtag(e,t)}catch(e){console.error("点击上报报错了~~"+e)}}},m=(exports.ENV={isXcxEnv:c.default.isXCX,isQQXCX:wx.isQQXCX,isPingouXcx:!1,isSpecialXcxEnv:"object"==("undefined"==typeof window?"undefined":i(window))&&window.location&&-1!=c.default.JD.url.getUrlParam("sourceEnd").indexOf("wxapp_"),platform:c.default.isXCX?"function"!=typeof getApp||"android"!==getApp().systemInfo.platform&&!/android/gi.test(getApp().systemInfo.system)?"ios":"android":/android/gi.test(navigator.userAgent)?"android":"ios"},function(e,t){var r=(arguments.length>2&&void 0!==arguments[2]?arguments[2]:{}).viewportObj,o=void 0===r?{}:r,n=arguments[3],i=void 0,a=function(){},c=function(e){"function"==typeof n&&n(e)};i=e.createIntersectionObserver(),a=function(){i&&("function"==typeof i.disconnect&&i.disconnect(),i=null)};try{i.relativeToViewport(o).observe(t,c)}catch(e){c()}return{disconnect:a}}),y=(exports.onceObserveOut=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=arguments[3],n=m(e,t,r,function(e){0===e.intersectionRatio&&("function"==typeof o&&o(),n.disconnect())})},exports.onceObserveIn=function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=arguments[3],n=m(e,t,r,function(e){e.intersectionRatio>0&&("function"==typeof o&&o(),n.disconnect())})},exports.getEventDataset=function(e){return e?Object.keys(e.currentTarget&&e.currentTarget.dataset||{}).length?e.currentTarget.dataset:e.detail&&e.detail.currentTarget&&e.detail.currentTarget.dataset||{}:{}},c.default.getSystemInfoSync().windowWidth);!c.default.isXCX&&y>540&&(y=540);
},{isPage:false,isComponent:false,currentFile:'pages/item/common/js/util/util.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/item/detail/store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}function a(e,a,t){return a in e?Object.defineProperty(e,a,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[a]=t,e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.storeFn=void 0;var t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../common/wxcontext.js")),o=require("../common/js/util/util.js"),r=e(require("../../../common/user_info")),i=require("../../../common/utils"),n=e(require("../../../common/fe_helper.js")),s=require("../common/js/handler/organize.js"),d=require("../common/js/model/base-model"),c=require("../common/js/share/card-share"),u=require("../common/js/share/card-share-pg"),p=require("../common/js/share/card-share-wantuan"),l=e(require("../common/constants/ptag-constants.js")),m=e(require("../../../common/cookie-v2/cookie.js")),f=getApp().systemInfo.SDKVersion;exports.storeFn=function(){return{state:{pageShow:!0,isLoading:!1,prstate:m.getCookie("prstate"),cpart:"main",cpartChanging:!1,lazyLoadThirdScreenFlag:!1,wxappType:o.ENV.isPingouXcx?"2":"1",skinStyle:o.ENV.isPingouXcx?"pingou_style pgxcx":"",isQQXCX:o.ENV.isQQXCX,closeVideoLive:!0,asyncFloors:{fReclike:!0,fDaoJia:!0,fOfflineStore:!0},isLowM:!1,scrollTop:"0px",windowHeight:"500rpx",windowWidth:"400rpx",skuId:"",floorsLayout:[],floorsData:{},domainData:{},domainExt:{},itemTitleStatus:"",itemTitleClass:"",adExpandStatus:"",isSupportNav:!0,searchBarHeight:32,searchBarMarginTop:4,isNotchScreen:!1,statusBarHeight:0,navCur:"",disableNavTab:!0,navHeight:0,itemNavBaseTop:0,customNavbarData:{title:"商品详情",isShowCapsule:!0,isCustom:!0,pageKey:"",backgroundOpacity:"0",isCustomNavBack:!0,isCustomCapsuleLeft:!1,leftIconLink:"https://img12.360buyimg.com/img/s80x80_jfs/t1/114882/6/6886/629/5ebe0e05Ecb1536e4/214ea4e4cd0ea826.png"},navHeightGot:!1,cartPosToBottom:165,returnToTopToBottom:110,cartPosHasAdjusted:!1,flags:{showSkeletonScreen:!0,showBackToTopFlag:!1,showPingouBtnFlag:!1,showAppFlag:!1,showReturnAppBtnFlag:!1,tjTuanBottomShow:!1,keepSameLiveVideo:!1,jxSearchBarSmallText:!1,showJxSearchBarFirseScreen:!1,jxSearchBarNotImmersive:!1,specificHoldHeight:!1,specificAllImageLoaded:!1,showCoverImgFlag:!0,scrollUnderMainImgFlag:!1,showYuyueDrawToast:!1},skeletonScreenData:{},loginLayerData:{hasImportLoginComponents:!0,isHideCloseLayerButton:!1},addressData:{address:"",addressId:"",areaId:""},shopDetail:{},layer:{address:{show:!1},service:{name:"service",show:!1,title:"服务",showIcon:!0},jxSpecService:{name:"jxSpecService",show:!1,title:"服务"},sku:{show:!1},kernelProps:{show:!1},share:{show:!1},sharetl0:{show:!1},sharetl1:{show:!1},sharetl2:{show:!1},discount:{show:!1},jxappExclusive:{show:!1},comment:{show:!1},plusPopup:{show:!1},hideMainShareBtn:!1},skuLayerData:{btnType:"",buyType:0},checkedServiceList:[],promo3cGift:"",curSelectedText:"",goodsNum:1,cart:{num:0,add:0,ani:{}},discount:{coupons:[],promotes:[],tipPromotion:{},couponTitle:"领券",promoteTitle:"促销",hasData:!1,bg:""},afterDiscount:{price:"",prevText:"",canGetCoupons:[],canUseCoupons:[],canUsePromotes:[]},pgappLauchConfigParam:{moduleName:"item",url:"",urlConfig:{rdLink:21},downloadAppGuideType:2,showBar:!0,showBottomBar:!0,setBottomBarVisible:!1,bottomBarConfig:{bottom:110}},launchAppParameter:"",appZxLaunchAppParameter:"",reviewAppParameter:"",answerAppParameter:"",launchBarAniFlag:"0",showCommentAnswerLaunch:!1,launchType:"",jxCommentAnswerYlToastDes:[],triggerLaunchErrorCount:0,klCopyConfigParam:{moduleName:"item",klCopyType:"0"},klCopyConfig:{},triggerKlDownloadGuideCount:0,bottomWidgetData:{exposePtag:"138963.4.5",clickPtag:"138963.4.6",right:0,bottom:"265px",zIndex:11},lookData:{appType:o.ENV.isPingouXcx?"jd-pingou":"jd-mall",recId:"",title:"",paging:!0,pageSize:20,maxPage:5,queryParams:{sku:"",cid1:"",cid2:"",cid3:""},bottom:{type:"",value:""},mpConfig:{pageId:"W_jdgwxcx_productdetail",goodsClickEventId:"W_jdgwxcx_productdetail_Product",goodsExposureEventId:"W_jdgwxcx_productdetail_ProductExpo",notGoodsClickEventId:"",notGoodsExposureEventId:""}},wantuanInfo:{isWanTuan:!1,recentBuyCurIndex:0,recentBuyTextIndex:0,recentBuyTextAnim:"in",acceptActiveIdArr:[],showToast:!1,isSimpleToast:!1,tipsTextArr:[],showProgress:!1},jxSpecPrice:{newerPrice:""},shareInfo:{width:420,height:336},shareOptions:{},isSupportCanvas2d:(0,i.compareVersion)(f,"2.9.0")>=0,isSupportAsyncShare:(0,i.compareVersion)(f,"2.12.0")>=0,hideSharePannel:!1,triggerShowShareDetail:0,isFromSharetl:!1,sharetlGuidShow:!1,isTuanOfFriend:!1,newerLayer:{},commentRid:"",dialog:{show:!1,data:{}},videoToastShow:!1,commonVideo:{url:"",show:!1,isFullScreen:!1},defaultImg:o.ENV.isPingouXcx?"https://img12.360buyimg.com/img/s640x640_jfs/t1/146671/22/19529/5007/5fe18907E7a6ce787/019185eb4a5a7027.png":"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",liveRecArgs:{authorId:"",liveId:"",videoId:""},isJxZhiying:!1,isJxZy:!1,littleHornData:{skuid:"",pageKey:"item1_jd",isHideLittleHorn:!0,liveCouponFloatingBottom:"440rpx",isIgnoreBannerMargin:!0,marketType:"1,2,3,4,5"},little2:!1,littleHorn2:!1,littleHornSupplyData:{skuid:"",pageKey:"item_jd",isHideLittleHorn:!0,marketType:"6",categoryId:""}},actions:{_chunkRenderFloor:function(e,a,t){var r=this;if(!e||0==e.length)return t&&t(),(0,o.nextTick)(function(){(0,o.dottingTest)("页面渲染完成",r)}),!1;var i=e.slice(0,a),n=e.slice(a),s={};i.forEach(function(e){if(s["floorsData."+e.fId]=e.fData,"fAsk"===e.fId){var a=r.data||{},t=a.skuId,i=a.domainData;(0,o.getProp)(i,"property.isCommentAndAskFloorDemotion")&&(0,d.commentAskFloor)({skuId:t}).then(function(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).body,a=void 0===e?{}:e;r.setData({"floorsData.fAsk":a.askInfo||{},"domainData.productComments":a.productComments})}).catch(function(e){console.log("评论问答接口报错",e)})}}),console.log("【商详v3】设置非首屏"+i.length+"个楼层的数据"),this.setData(s),this.$setTimeout(function(){r._chunkRenderFloor(n,a,t)},50)},_setFloorData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=this,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=[],n={},d=[],c=this._isChange?e.length:8,u={};this._isChange=!0;var p=!0;e.forEach(function(a,t){var r={fId:a.fId},s=t<e.length-1&&e[t+1],l=a.fStyle&&a.fStyle.height>0,m=s&&s.fStyle&&s.fStyle.height>0;if(p&&l&&(p=!1),"fSpecialActivity"==a.fId&&a.fData&&a.fData.type&&2==a.fData.type&&a.fData.toUrl){var f=/#(?:\/\?)?/,h=a.fData.toUrl;a.fData.toUrl=f.test(h)?h.replace(f,"#/?"):h+"#/?"}if(l&&m?r.fStyle=1:l?r.fStyle=2:m&&(r.fStyle=3),p){var g=!0,I=!1,y=(0,o.getProp)(s,"fId");["fMainImage","fClothesColor"].includes(a.fId)&&!["fJdPrice"].includes(y)&&(g=!1),"fService"==a.fId&&"fNewRank"==y&&(g=!1),"fPromoComb"==y&&(0,o.getProp)(s,"fData.extMap.imageUrl")&&(g=!1),["fDualPriceGuide","fNewRank"].includes(a.fId)&&(g=!1),"fName"==a.fId&&"fNewRank"==y&&(I=!0),g?r.fStyle=m?5:I?6:4:I&&(r.fStyle=7)}if("fCentral"!=a.fId&&"fBaitiaoFfk"!=a.fId&&"fCouponFission"!=a.fId&&"fSupplyCentral"!=a.fId&&"fLocCurrency"!=a.fId&&"fGiftMoney"!=a.fId||(r.fStyle=0),i.push(r),"fMainImage"===a.fId&&a.fData&&a.fData.liverecVideo&&a.fData.liverecVideo.videoId){var v=a.fData.liverecVideo&&a.fData.liverecVideo.ext||{};u.authorId=v.authorId||"",u.liveId=v.liveId||"",u.videoId=a.fData.liverecVideo.videoId||""}"fPresaleNotice"===a.fId&&a.fData&&a.fData.process&&a.fData.process.length&&a.fData.process.forEach(function(e){if(3==e.type){var a={0:"special_normal_type3",1:"special_red_type3"},t=e.lightTxt.replace("{","{#1#").split(/\{|\}/).map(function(e){var t=/^#(\d+)#/.exec(e),o=t&&t.length?a[t[1]]:a[0];return{text:e.replace(/^#\d+#/,""),class:o}});console.log("111111111111",t),e.msgArr=t}}),t>=c?d.push(a):n[a.fId]=a.fData});var l=(0,o.getProp)(t,"property.isPingou")&&!o.ENV.isPingouXcx?"pingou_style":this.data.skinStyle,m=(0,o.getProp)(t,"property.zhiyingType"),f=(0,o.getProp)(t,"spattr.isJxzy"),h="";l&&["sdnp","nup","qynp"].includes((0,o.getProp)(t,"priceInfo.priceType"))&&(0,o.getProp)(t,"priceInfo.subPrice")>0&&(h=(0,o.getProp)(t,"priceInfo.subPrice")),(0,o.dottingTest)("设置首屏数据",this),this.setData({skinStyle:l,floorsLayout:i,floorsData:n,"jxSpecPrice.newerPrice":h,domainData:t,domainExt:r,liveRecArgs:Object.assign({},this.data.liveRecArgs,u),isJxZhiying:1==m||2==m,isJxZy:f&&1==f,isTuanOfFriend:(0,s.getIsTuanOfFriend)((0,o.getProp)(t,"jxPingou.quickTuan.tuanInfo")||[])},function(){(0,o.dottingTest)("首屏"+c+"个楼层渲染完成",a),a._hitFirstScreenQuery||a.speedMark(11),a._chunkRenderFloor(d,20,function(){(0,o.dottingTest)("分批设置非首屏数据",a),!a.data.lazyLoadThirdScreenFlag&&a.setData({lazyLoadThirdScreenFlag:!0}),a._setServiceLayerData(),a._initAddress(),a._reportExp()}),a._updateCurrentSelect()})},_setLookData:function(e){var a=o.ENV.isPingouXcx||(0,o.getProp)(e,"property.isPingou");this.setData({"lookData.recId":a?5828:10262,"lookData.bottom.type":a?"text":"custom","lookData.bottom.value":a?"没有更多商品了":"","lookData.queryParams.sku":(0,o.getProp)(e,"skuInfo.skuId"),"lookData.queryParams.cid1":(0,o.getProp)(e,"skuInfo.category.0"),"lookData.queryParams.cid2":(0,o.getProp)(e,"skuInfo.category.1"),"lookData.queryParams.cid3":(0,o.getProp)(e,"skuInfo.category.2")})},_updatePgWantuanShareId:function(){var e=this,a=(this.data||{}).skuId,t=(0,o.getProp)(this.data,"domainData.jxPingou.wTuan");return!t||1!=t.isNeedHelper||t.shareId?t.shareId?Promise.resolve({shareId:t.shareId}):Promise.resolve({}):(0,d.getWantuanShareId)(a,t.activeId).then(function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=0,r=0;if(a.shareId){if(e.setData({"domainData.jxPingou.wTuan.shareId":a.shareId,"wantuanInfo.useNewShare":!0}),a.helpEndTime>0){var i=parseInt(n.getServerTime()/1e3),s=parseInt(a.helpEndTime)-i,d=(0,o.getTimeDetail)(s)||{};d.days>0||d.hours>0?t=24*(d.days||0)+parseInt(d.hours):r=parseInt(d.minutes)}e.$setTimeout(function(){e._refreshPage()},500)}return{shareId:a.shareId,remainHours:t,remainMins:r}}).catch(function(e){})},_setAfterDiscountData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=(e.find(function(e){return"fPromoComb"===e.fId})||{}).fData||{},o=t.parallelPromotion&&t.parallelPromotion.activity&&t.parallelPromotion.activity[0]||{},r=t.coupon||{},n=t.promotion||{},s=t.preferentialSkin||{},d=t.guide||{},c=r.couponInfo,u=void 0===c?[]:c,p=n.activity,l=void 0===p?[]:p,m=a||{},f=m.purchaseOnePrice,h=void 0===f?"":f,g=m.benefitDesc,I=void 0===g?"":g,y=m.canJoinCoupon,v=void 0===y?{}:y,D=m.canUseCoupon,P=void 0===D?{}:D,w=m.promotion,x=void 0===w?{}:w,S=(v.couponList||[]).map(function(e){return e.batchId}),C=(P.couponList||[]).map(function(e){return e.batchId+"_"+(e.couponId||"")}),_=(x.promotionList||[]).map(function(e){return e.promoId}),T=[],k=[],b=[],j=[],N=[];(0,i.deepExtend)(u).forEach(function(e){e.jxSpecial=0,e.jSubsidy?e.jxSpecial=1:"limit_jxapp"===e.from?e.jxSpecial=2:"xinren618"===e.from?e.jxSpecial=3:1!==e.vipCard&&2!==e.vipCard||(e.jxSpecial=4),S.includes(e.batchId)&&e.applicability?b.push(e):C.includes(e.batchId+"_"+(e.couponId||""))&&!e.applicability?j.push(e):T.push(e)}),(0,i.deepExtend)(l).forEach(function(e){_.includes(1*e.promoId)?N.push(e):k.push(e)}),this.setData({"discount.parallelPromotion":o,"discount.coupons":T,"discount.tipPromotion":t.tipPromotion||{},"discount.couponTitle":r.title||"领券","discount.promotes":k,"discount.promoteTitle":n.title||"促销","discount.promoteInfo":n.desc||[],"discount.preferentialSkin":s||"","discount.hasData":!!(o.tips||u.length||l.length),"discount.guideTitle":d.title||"优惠方案","discount.guideSummary":d.summary||"","discount.guidePrice":d.price||"","afterDiscount.price":h,"afterDiscount.prevText":I,"afterDiscount.canGetCoupons":b,"afterDiscount.canUseCoupons":j,"afterDiscount.canUsePromotes":N})},_updateAfterDiscountCouponsData:function(e){var a=this.data.afterDiscount,o=void 0===a?{}:a,r=(0,i.deepExtend)(o.canGetCoupons||[]),n=(0,i.deepExtend)(o.canUseCoupons||[]),s=[];e.sort(function(e,a){return a-e}).forEach(function(e){r[e]&&(r[e].applicability=!1,s.push(r[e].encryptedKey),n.unshift(r[e]),r.splice(e,1))}),this.setData({"afterDiscount.canGetCoupons":r,"afterDiscount.canUseCoupons":n}),t.default.JD.events.trigger("skuLayer.canGetCoupon.draw",{sku:this.data.skuId,couponkeys:s})},_updateCouponsData:function(e,t){if(this.data.discount&&this.data.discount.coupons){var o=this.data.discount.coupons.length;e<0||e>=o||this.setData(a({},"discount.coupons["+e+"].applicability",!!t))}},_updateCurrentSelect:function(){var e=this.data,a=e.skuId,t=e.goodsNum,o=this.data.domainData,r=o.colorSizeInfo,i=void 0===r?{}:r,n=o.jdInfo,d=(void 0===n?{}:n).minBuyNum,c=void 0===d?1:d,u=i.colorSize,p=void 0===u?[]:u;this.setData({goodsNum:Math.max(c,t),curSelectedText:(0,s.getCurrentSelect)(a,p).text.join("，")})},_setLayer:function(e,t){t?this.setData(a({},"layer."+e+".show",!0)):this.setData(a({},"layer."+e+".show",!1))},_setServiceLayerData:function(){var e=this,t=this.data.floorsData,r=void 0===t?{}:t;(0,o.getProp)(r,"fSpecialService.specService.length")>0&&r.fSpecialService.specService.forEach(function(t){t&&t.name&&t.layer&&!t.toUrl&&(t.layer.show=!1,t.layer.name=t.name,t.layer.title=t.layer&&t.layer.title,delete t.layer.content,e.setData(a({},"layer."+t.name,t.layer)))})},_openSkuLayer:function(e,a){var t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",r=arguments[3],i=this.data.domainExt,n=(void 0===i?{}:i).mainButtonType,s=a-0;this.setData({skuLayerData:{btnType:e,buyType:s,btnAction:t}}),0!=s&&o.reporter.reportExposure(l.LAYER_SKU_TWO_CONFIRM_EXP),"advance_buy"===n?("addToCart"==e&&o.reporter.reportClick(l.CLICK_CURRENT_FRONT_BUY),"select"==r&&o.reporter.reportExposure(l.EXP_CURRENT_FRONT_BUY)):"addcart"===n&&("addToCart"==e&&o.reporter.reportClick(l.CLICK_CURRENT_GO_BUY),"select"==r&&o.reporter.reportExposure(l.EXP_CURRENT_GO_BUY))},_updateFlags:function(e,t){e&&this.setData(a({},"flags."+e,!!t))},_setShareOptions:function(e,a){var t=this.data,r=t.domainData,i=void 0===r?{}:r,n=t.floorsData,s=void 0===n?{}:n,d=t.isLowM,c=i.priceInfo,u=i.skuInfo,p=i.wareImage,l=i.wxapp,m=i.shareInfo,f=u.skuId,h=u.skuName,g=u.category,I=l.price1,y=l.price2,v=l.imgUrl,D=l.label,P=l.rebate,w=l.type,x=void 0===w?0:w,S=l.time,C=void 0===S?0:S,_=l.btnImgUrl,T=l.button,k=l.ext,b=void 0===k?{}:k,j=p.map(function(e){return e.share||e.big||e.small}),N=i.property&&i.property.isPingou&&i.property.isPingouShop,E={isLowM:d,isPingou:N,drawFunc:"",needDraw:!0,category:g,width:this.data.shareInfo.width,height:this.data.shareInfo.height,sku:f,name:h.trim(),wantuanBgImg:b.wTuanHelperBackgroundUrl,bgImg:b.wTuanShareBackgroundUrl||v,btnImgUrl:_,btnTxt:T,grayPrice:I,redPrice:y,jdPrice:c.jdPrice,oriPrice:c.opPrice,cover:j||[],type:x,activeLeftTime:C,fxLabel:D||(N?"返":""),priceLabel:i.priceLabel,fxPrice:P,shareInfo:m,coupons:s.fPromoComb&&s.fPromoComb.coupon&&s.fPromoComb.coupon.couponInfo?s.fPromoComb.coupon.couponInfo||[]:[],flags:s.fName&&s.fName.imgToWareName?s.fName.imgToWareName||[]:[],service:(s.fService&&s.fService.supplier&&s.fService.supplier.serviceList&&s.fService.supplier.serviceList.length>0?[{slogan:"工厂直供"}]:[]).concat(s.fService&&s.fService.customer?s.fService.customer.serviceList||[]:[]),tuanMember:i.jxPingou?i.jxPingou.pgTuanMember||2:2,kaiTuanNum:i.jxPingou?i.jxPingou.pgSummary||"":"",cardBtnImg:(0,o.getProp)(this.data,"wantuanInfo.isWanTuan")?"https://img10.360buyimg.com/img/s204x60_jfs/t1/118556/10/18895/12477/5f732509E697c1510/deb67e446734c800.png":"https://img10.360buyimg.com/img/s500x147_jfs/t1/132017/18/19679/56967/5fd5e742E5ea10fe6/1942390d101ee7e2.png",success:function(a){e&&e(a)},fail:function(){},wantuanSuccess:function(e){a&&a(e)},wantuanFail:function(){}};N||(0,o.getProp)(this.data,"wantuanInfo.isWanTuan")||(0,o.getProp)(this.data,"domainData.jdInfo.fanxian.show")?E.drawFunc="initCardImageJx":d||(E.drawFunc="initCardImageJd"),(0,o.getProp)(this.data,"wantuanInfo.isWanTuan")&&"1"==(0,o.getProp)(this.data,"domainData.jxPingou.wTuan.isNeedHelper")&&(0,o.getProp)(this.data,"domainData.jxPingou.wTuan.needHelperCount")>(0,o.getProp)(this.data,"domainData.jxPingou.wTuan.currentHelperCount")&&(E.drawFunc="initCardImageWantuan"),this.setData({shareOptions:E}),this.data.isSupportAsyncShare||this._drawShareCard()},_initAddress:function(){console.log("初始化地址");var e=(0,o.getProp)(this.data,"floorsData.fAddress")||{},a=e.cloudAddr,i=void 0===a?{}:a,n=e.defaultAddr,s=void 0===n?{}:n,d=this.data.domainData,c=void 0===d?{}:d;(0,o.getProp)(c,"property.updateCookieWqAddrEnable")&&s&&r.updateAddress({addressId:s.addressId||0,areaId:s.provinceId+"_"+s.cityId+"_"+s.countyId+"_"+s.townId,areaName:s.provinceName+"_"+s.cityName+"_"+s.countyName+"_"+s.townName,addressName:s.fullAddress||"",coordinate:s.longitude+","+s.latitude}),i&&i.succ&&i.cloudInfo&&r.updateAddress({wq_addr:i.cloudInfo});var u=r.getAddress(),p=u.addressName,l=u.areaId,m=u.addressId,f=u.areaName,h=void 0===f?"":f;t.default.JD.cookie.get("wq_addr")?this.setData({"addressData.address":p||h.replace(/_/g,""),"addressData.areaId":l,"addressData.addressId":m,"addressData.provinceId":l.split("_")[0]||"","addressData.cityId":l.split("_")[1]||"","addressData.provinceName":h.split("_")[0]||"","addressData.cityName":h.split("_")[1]||""}):(i&&i.addressDetail?this.setData({"addressData.address":i.addressDetail,"addressData.areaId":i.fourAreaId&&i.fourAreaId.join("_"),"addressData.addressId":i.addressId}):s&&this.setData({"addressData.address":""+s.provinceName+s.cityName+s.countyName+s.townName,"addressData.areaId":s.provinceId+"_"+s.cityId+"_"+s.countyId+"_"+s.townId,"addressData.provinceId":""+s.provinceId,"addressData.cityId":""+s.cityId,"addressData.provinceName":""+s.provinceName,"addressData.cityName":""+s.cityName}),console.warn("商详v3前端没取到地址！"))},_drawShareCard:function(e){var a=this.data.shareOptions;if(!a.needDraw)return e&&e();"initCardImageJx"===a.drawFunc?(0,u.initCardImage)(a,e):"initCardImageJd"===a.drawFunc?(0,c.initCardImage)(a,e):"initCardImageWantuan"===a.drawFunc?(0,p.initCardImage)(a,e):e&&e(),this.setData({"shareOptions.needDraw":!1})}}}};
},{isPage:false,isComponent:false,currentFile:'pages/item/detail/store.js'});$gwx25_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_0 || [];
function gz$gwx25_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_0=true;
var x=['./pages/item/components/app-launch-bar/app-launch-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/app-launch-bar/app-launch-bar.wxml'] = [$gwx25_XC_0, './pages/item/components/app-launch-bar/app-launch-bar.wxml'];else __wxAppCode__['pages/item/components/app-launch-bar/app-launch-bar.wxml'] = $gwx25_XC_0( './pages/item/components/app-launch-bar/app-launch-bar.wxml' );
	;__wxRoute = "pages/item/components/app-launch-bar/app-launch-bar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/app-launch-bar/app-launch-bar.js";define("pages/item/components/app-launch-bar/app-launch-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=require("../../common/js/util/util.js"),r=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("../../common/constants/ptag-constants"));new t.JDComponent({properties:{skuId:String},behaviors:[],data:{isShow:!1,showAnim:!1,parameter:""},observers:{skuId:function(t){t&&this._init()}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{_init:function(){var t=this,n=this.data.skuId,o=getApp(),i=!o.isAppShare.isAppBarClosed;if(i){this.setData({isShow:i}),wx.require("../../common-components/launch-jdapp/util.js",function(e){var r=e.getAppSchema("item",{skuId:n,source:"wxapp_foot"});t.setData({parameter:r})},function(t){var e=t.mod,r=t.errMsg;console.error("path: "+e+", "+r)});var s="",a=getCurrentPages().length,p=getCurrentPages()[a-1];o&&o.isAppShare&&p.baseSkuId==o.isAppShare.sku?(s=r.BOTTOM_APP_LAUNCH_EXP,this.clickPtag=r.BOTTOM_APP_LAUNCH_CLICK):(s=r.BOTTOM_APP_ACROSS_ITEM_LAUNCH_EXP,this.clickPtag=r.BOTTOM_APP_ACROSS_ITEM_LAUNCH_CLICK),this.reportExposure||(this.reportExposure=!0,e.reporter.reportExposure(s)),this.bind||(this.bind=!0,o.event.on("appBarClosed",function(){t.setData({showAnim:!0},function(){t.$setTimeout(function(){t.setData({isShow:!1})},1e3)})}))}},onLaunchAppError:function(){this.triggerEvent("onLaunchAppError")},onClick:function(){e.reporter.reportClick(this.clickPtag)},onClose:function(){getApp().event.emit("appBarClosed")}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/app-launch-bar/app-launch-bar.js'});require("pages/item/components/app-launch-bar/app-launch-bar.js");$gwx25_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_1 || [];
function gz$gwx25_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_1=true;
var x=['./pages/item/components/app-launch/app-launch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/app-launch/app-launch.wxml'] = [$gwx25_XC_1, './pages/item/components/app-launch/app-launch.wxml'];else __wxAppCode__['pages/item/components/app-launch/app-launch.wxml'] = $gwx25_XC_1( './pages/item/components/app-launch/app-launch.wxml' );
	;__wxRoute = "pages/item/components/app-launch/app-launch";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/app-launch/app-launch.js";define("pages/item/components/app-launch/app-launch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),n=require("../../common/js/util/util.js"),e=function(t){if(t&&t.__esModule)return t;var n={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n.default=t,n}(require("../../common/constants/ptag-constants"));new t.JDComponent({properties:{skuId:String,top:{type:String,value:0},aniFlag:String},behaviors:[],data:{parameter:"",animationClass:""},observers:{skuId:function(t){t&&this._init()},aniFlag:function(t,n){t!=n&&this._showAni()}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{_init:function(){var t=this,r=this.data.skuId,i="",a=getApp(),o=getCurrentPages().length,s=getCurrentPages()[o-1];a&&a.isAppShare&&s.baseSkuId==a.isAppShare.sku?(i=e.APP_LAUNCH_EXP,this.clickPtag=e.APP_LAUNCH_CLICK):(i=e.APP_ACROSS_ITEM_LAUNCH_EXP,this.clickPtag=e.APP_ACROSS_ITEM_LAUNCH_CLICK),this.reportExposure||(this.reportExposure=!0,n.reporter.reportExposure(i)),wx.require("../../common-components/launch-jdapp/util.js",function(n){t.setData({parameter:n.getAppSchema("item",{skuId:r,source:"wxapp",ptag:t.clickPtag})})},function(t){var n=t.mod,e=t.errMsg;console.error("path: "+n+", "+e)})},onLaunchAppError:function(){this.triggerEvent("onLaunchAppError")},onClick:function(){n.reporter.reportClick(this.clickPtag)},_showAni:function(){var t=this.data.aniFlag;"1"==t?this.setData({animationClass:"foldAnimation"}):"2"==t&&this.setData({animationClass:"expandAnimation"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/app-launch/app-launch.js'});require("pages/item/components/app-launch/app-launch.js");$gwx25_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_2 || [];
function gz$gwx25_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'promotionBanner']],[3,'bannerImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_2=true;
var x=['./pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_2_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'] = [$gwx25_XC_2, './pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'];else __wxAppCode__['pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml'] = $gwx25_XC_2( './pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.wxml' );
	;__wxRoute = "pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js";define("pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(r[t]=e[t]);return r.default=e,r}var r=require("../../../../bases/component.js"),t=e(require("../../../../common/fe_helper")),n=require("../../common/js/util/util"),o=e(require("../../common/constants/ptag-constants")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../common/js/behaviors/component.js")),p=null;new r.JDComponent({properties:{skinStyle:String,pgBanner:Object,promotionBanner:Object,fanxian:Object,priceLabel:String,price:String,newerPrice:String,linePrice:String,singlePrice:String,afterDiscount:Object,launchAppParameter:String},behaviors:[i.default],data:{timeObj:{},shareFromJxapp:getApp()&&getApp().isAppShare&&getApp().isAppShare.fromJxapp},observers:{pgBanner:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(p&&(this.$clearTimeout(p),this.setData({timeObj:{}})),e&&e.remain>0){var r=parseInt(t.getServerTime()/1e3)+parseInt(e.remain);this._initTimer(r)}this._reportExp()}},methods:{_reportExp:function(){var e=(0,n.getProp)(this.data,"pgBanner.bannerType");1==e?n.reporter.reportExposure(o.EXP_BIPIN_BANNER):2==e?n.reporter.reportExposure(o.EXP_BELT_LANEWERTUAN):3==e?n.reporter.reportExposure(o.EXP_BELT_NEWERTUAN):5==e||9==e?n.reporter.reportExposure(o.EXP_BELT_BUTIE):4==e?n.reporter.reportExposure(o.EXP_BELT_GAOFAN):6==e&&n.reporter.reportExposure(o.EXP_BELT_QUANFAN)},_initTimer:function(e){var r=this,o=parseInt(t.getServerTime()/1e3),i=e-o;i<=0?this.triggerEvent("countDownOver"):(this.setData({timeObj:(0,n.getTimeDetail)(i)}),p=this.$setTimeout(function(){r._initTimer(e)},1e3))},onShowGwfxTips:function(){this.triggerEvent("onShowGwfxTips")},onGoActiveEntry:function(e){var r=e.currentTarget.dataset.tourl;1==(0,n.getProp)(this.data,"pgBanner.bannerType")&&n.reporter.reportClick(o.CLICK_BIPIN_BANNER_ICON),r&&(0,n.gotoUrl)(this,{url:r})},onLaunchAppError:function(){this.triggerEvent("onHandleKlDownload")},onShowDiscountLayer:function(){this.triggerEvent("onShowDiscountLayer")}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js'});require("pages/item/components/banner-atmosphere-pg/banner-atmosphere-pg.js");$gwx25_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_3 || [];
function gz$gwx25_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'afterDiscount'])
Z([[6],[[7],[3,'afterDiscount']],[3,'price']])
Z([3,'bubblePrice'])
Z([[7],[3,'price']])
Z([3,'countDown'])
Z([[2,'&&'],[[7],[3,'timeObj']],[[2,'>'],[[6],[[7],[3,'timeObj']],[3,'days']],[1,0]]])
Z([3,'yushouPrice'])
Z([[7],[3,'mainPrice']])
Z([[7],[3,'mainDesc']])
Z([[7],[3,'subPrice']])
Z([[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[7],[3,'presalePrice']]]]])
Z([[7],[3,'subDesc']])
Z([[7],[3,'skinStyle']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,1]],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,2]]])
Z([3,'pluszx-atmos__main'])
Z([[9],[[8],'afterDiscount',[[7],[3,'afterDiscount']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[[2,'>'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,13]])
Z([3,'pluszx-subscribe-atmos'])
Z([[6],[[7],[3,'specialProcess']],[3,'num']])
Z([[2,'>'],[[6],[[7],[3,'banner']],[3,'remain']],[1,0]])
Z([3,'pluszx-subscribe-atmos__countdown'])
Z(z[21])
Z([[9],[[8],'className',[1,'pluszx-subscribe-atmos__countdown-timer']],[[8],'timeObj',[[7],[3,'timeObj']]]])
Z(z[4])
Z([[6],[[6],[[7],[3,'banner']],[3,'txt']],[3,'length']])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,4]],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,5]]])
Z([3,'special-atmos-new subscribe'])
Z([a,[3,'background-image: url(\x27'],[[6],[[7],[3,'banner']],[3,'bannerImg']],[3,'\x27);background-size: cover;']])
Z([3,'special-atmos-new__main'])
Z([[2,'!'],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'price_origin']]])
Z([3,'special-atmos-new__price'])
Z([[9],[[9],[[9],[[9],[[8],'priceDesc',[[6],[[7],[3,'afterDiscount']],[3,'prevText']]],[[8],'price',[[6],[[7],[3,'afterDiscount']],[3,'price']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'background',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'rec_bubble_c']]]],[[8],'color',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'rec_predict_c']]]])
Z(z[2])
Z([3,'line_price-people'])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'price_line']])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yuyue_text']])
Z([[2,'||'],[[2,'!'],[[7],[3,'isPingouXcx']]],[[2,'>'],[[6],[[12],[[7],[3,'setPrice']],[[5],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'price_presell']]]],[3,'decimal']],[1,0]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'skinStyle']]],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yuyue_text']]])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'banner']],[3,'remain']],[1,0]],[[6],[[6],[[7],[3,'banner']],[3,'txt']],[3,'length']]])
Z([3,'special-atmos-new__countdown'])
Z(z[21])
Z([[8],'timeObj',[[7],[3,'timeObj']]])
Z(z[4])
Z(z[26])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,7]],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,8]]])
Z([a,[3,'special-atmos-new '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,7]],[1,'seckill'],[1,'flash']]])
Z([[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]]])
Z([[7],[3,'isPingouXcx']])
Z(z[15])
Z(z[0])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'priceInfo']],[3,'opPrice']],[1,0]],[[2,'>'],[[2,'*'],[[6],[[7],[3,'priceInfo']],[3,'opPrice']],[1,1]],[[2,'*'],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']],[1,1]]]])
Z(z[15])
Z(z[0])
Z(z[21])
Z(z[43])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,3]])
Z([3,'special-atmos-new yushou'])
Z(z[32])
Z(z[49])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预售价：']]],[[8],'mainPrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_price']]]],[[8],'subLabel',[1,'定金：']]],[[8],'subPrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'subDesc',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest_desc']]]])
Z(z[6])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'定 金']]],[[8],'mainLabelClass',[1,'big']]],[[8],'mainPrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'mainDesc',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest_desc']]]],[[8],'subLabel',[[2,'?:'],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_purchase_price']],[1,'预售到手价'],[1,'预售价']]]],[[8],'subPrice',[[2,'||'],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_purchase_price']],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_price']]]]],[[8],'presalePrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'plus_yushou_price']]]])
Z(z[6])
Z([[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[[2,'?:'],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_purchase_price']],[1,'预售到手价'],[1,'预售价']]]],[[8],'mainPrice',[[2,'||'],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_purchase_price']],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_price']]]]])
Z(z[6])
Z(z[21])
Z(z[41])
Z(z[43])
Z(z[4])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_price_protect_icon']])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,9]])
Z([[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'context_img']],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]],[[2,'||'],[[2,'>'],[[6],[[7],[3,'banner']],[3,'remain']],[1,0]],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'act_logo_img']]]])
Z([3,'special-atmos-new belt belt-new'])
Z([[2,'+'],[[2,'+'],[1,'background-image: url('],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'context_img']]],[1,')']])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'afterDiscount']],[3,'price']],[[2,'==='],[[6],[[7],[3,'afterDiscount']],[3,'price']],[1,0]]],[[2,'>='],[[6],[[7],[3,'afterDiscount']],[3,'price']],[1,0]]])
Z(z[41])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'act_logo_img']])
Z(z[21])
Z(z[5])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'right_shade_img']])
Z(z[29][2])
Z([3,'special-atmos-new belt'])
Z([[2,'+'],[[2,'+'],[1,'background-image: url('],[[6],[[7],[3,'banner']],[3,'bannerImg']]],[1,')']])
Z([[2,'&&'],[[6],[[7],[3,'banner']],[3,'ext']],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'content']]])
Z(z[21])
Z(z[5])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,10]],[[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,11]]])
Z(z[21])
Z(z[5])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,12]])
Z([[7],[3,'afterDiscount']])
Z([3,'onCountDownOver'])
Z([3,'onShowDiscountLayer'])
Z([3,'onShowGwfxTips'])
Z([[7],[3,'fanxian']])
Z([[6],[[7],[3,'priceInfo']],[3,'opPrice']])
Z([[7],[3,'banner']])
Z([[6],[[7],[3,'priceInfo']],[3,'jdPrice']])
Z([[7],[3,'priceLabel']])
Z(z[12])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,14]])
Z([3,'spec-atmosphere__main'])
Z([[2,'?:'],[[6],[[7],[3,'banner']],[3,'bannerImg']],[[2,'+'],[[2,'+'],[1,'background: url('],[[6],[[7],[3,'banner']],[3,'bannerImg']]],[1,') no-repeat;background-size: 100% 100%;']],[1,'']])
Z([3,'spec-atmosphere__price'])
Z(z[15])
Z(z[0])
Z([3,'sale-atmos__doubleprice'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[1,0]],[[2,'>'],[[2,'*'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[1,1]],[[2,'*'],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']],[1,1]]]])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'limit_text']])
Z([[6],[[7],[3,'banner']],[3,'bannerIcon']])
Z([[2,'&&'],[[7],[3,'timeObj']],[[6],[[7],[3,'timeObj']],[3,'hours']]])
Z(z[5])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,15]])
Z([3,'sale-atmos__banner'])
Z(z[113])
Z(z[15])
Z(z[0])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,16]])
Z(z[30])
Z([a,z[29][1],z[29][2],[3,'\x27)']])
Z(z[48])
Z(z[17])
Z([[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'rightRuleCheckUrl']])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,18]])
Z(z[59])
Z([3,'special-atmos-new__price_two'])
Z(z[49])
Z(z[62])
Z(z[6])
Z(z[64])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'定 金']]],[[8],'mainLabelClass',[1,'big']]],[[8],'mainPrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest']]]],[[8],'mainDesc',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_earnest_desc']]]],[[8],'subLabel',[1,'预售价']]],[[8],'subPrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_price']]]],[[8],'presalePrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'plus_yushou_price']]]],[[8],'isMiao',[1,true]]])
Z(z[6])
Z([[9],[[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'mainLabel',[1,'预售价']]],[[8],'mainPrice',[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'yushou_price']]]])
Z(z[6])
Z(z[21])
Z(z[43])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,1001]])
Z([a,[3,'wxzx-atmos__price_area '],[[2,'?:'],[[6],[[7],[3,'afterDiscount']],[3,'price']],[1,'with_after_discount_price'],[1,'']]])
Z(z[15])
Z(z[0])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]],[1,0]]],[[2,'&&'],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'linePrice']]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]],[1,0]]]])
Z([3,'price_double_warp'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]],[1,0]]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'priceInfo']],[3,'priceType']],[1,'sdnp']],[[2,'=='],[[6],[[7],[3,'priceInfo']],[3,'priceType']],[1,'rp']]],[[2,'=='],[[6],[[7],[3,'priceInfo']],[3,'priceType']],[1,'nup']]],[[2,'=='],[[6],[[7],[3,'priceInfo']],[3,'priceType']],[1,'qym']]],[[2,'=='],[[6],[[7],[3,'priceInfo']],[3,'priceType']],[1,'qynp']]])
Z([[2,'&&'],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'linePrice']]]]],[[2,'>'],[[2,'-'],[[6],[[7],[3,'priceInfo']],[3,'linePrice']],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]],[1,0]]])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,1003]])
Z([3,'special-atmos-new pyby'])
Z([a,z[29][1],z[29][2],[3,'\x27);']])
Z([[2,'&&'],[[6],[[7],[3,'banner']],[3,'ext']],[[2,'!=='],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'isMgpbsNewStyle']],[1,'1']]])
Z(z[48])
Z(z[15])
Z(z[0])
Z([3,'right_area'])
Z([[2,'&&'],[[6],[[7],[3,'banner']],[3,'ext']],[[2,'=='],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'isMgpbsNewStyle']],[1,'1']]])
Z([[6],[[7],[3,'banner']],[3,'txt']])
Z([3,'index'])
Z(z[26])
Z([[6],[[7],[3,'banner']],[3,'rightContent']])
Z([[2,'&&'],[[6],[[7],[3,'banner']],[3,'bannerIcon']],[[6],[[7],[3,'banner']],[3,'popup']]])
Z([3,'isPlusPurchaseOnePrice'])
Z([3,'baiyi_atmos_price'])
Z([[6],[[12],[[7],[3,'setPrice']],[[5],[[5],[[5],[[6],[[7],[3,'couponGuide']],[3,'purchaseOnePrice']]],[1,undefined]],[1,true]]],[3,'decimal']])
Z([3,'daily'])
Z([[6],[[7],[3,'priceInfo']],[3,'jdPriceDesc']])
Z(z[48])
Z([[6],[[12],[[7],[3,'setPrice']],[[5],[[5],[[5],[[6],[[7],[3,'priceInfo']],[3,'jdPrice']]],[1,undefined]],[1,true]]],[3,'decimal']])
Z([[9],[[9],[[9],[[9],[[8],'priceDesc',[[6],[[7],[3,'priceInfo']],[3,'rangePriceDesc']]],[[8],'price',[[6],[[7],[3,'priceInfo']],[3,'rangePrice']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'background',[1,'#FFDED9']]],[[8],'isPlusPurchaseOnePrice',[1,true]]])
Z(z[2])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,1002]])
Z([3,'baiyi_atmos'])
Z([a,z[29][1],z[29][2],[3,'\x27); '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'banner']],[3,'ext']],[[2,'==='],[[6],[[6],[[7],[3,'banner']],[3,'ext']],[3,'isYhfg']],[1,'1']]],[[6],[[7],[3,'banner']],[3,'txt']]],[1,'height: 134rpx;'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'domainData']],[3,'couponGuide']],[[2,'=='],[[6],[[6],[[7],[3,'domainData']],[3,'couponGuide']],[3,'bybtShowStatus']],[1,true]]],[[6],[[6],[[7],[3,'domainData']],[3,'couponGuide']],[3,'purchaseOnePrice']]])
Z([[9],[[9],[[8],'priceInfo',[[7],[3,'priceInfo']]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'couponGuide',[[6],[[7],[3,'domainData']],[3,'couponGuide']]]])
Z(z[164])
Z(z[165])
Z([3,'subsidy'])
Z([3,'price'])
Z(z[168])
Z(z[170])
Z([[9],[[9],[[9],[[8],'priceDesc',[[6],[[7],[3,'priceInfo']],[3,'rangePriceDesc']]],[[8],'price',[[6],[[7],[3,'priceInfo']],[3,'rangePrice']]]],[[8],'priceLabel',[[7],[3,'priceLabel']]]],[[8],'background',[1,'#F9DCD9']]])
Z(z[2])
Z([[6],[[7],[3,'priceInfo']],[3,'dailyPrice']])
Z([3,'baiyi_atmos_tag'])
Z([3,'baiyiJump'])
Z([3,'logo_arrow'])
Z([[6],[[7],[3,'banner']],[3,'toUrl']])
Z([[6],[[7],[3,'banner']],[3,'rightArrow']])
Z(z[159])
Z([[2,'=='],[[6],[[7],[3,'banner']],[3,'bannerType']],[1,1004]])
Z([3,'special-atmos-new edp'])
Z([a,z[29][1],z[29][2],z[152][3]])
Z([a,[3,'special-atmos-new__price '],z[142][2]])
Z([3,'main_price'])
Z(z[48])
Z(z[33])
Z(z[2])
Z([[2,'&&'],[[6],[[7],[3,'priceInfo']],[3,'priceIcon']],[[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[6],[[7],[3,'priceInfo']],[3,'subPrice']]]]]])
Z(z[157])
Z(z[162])
Z([[2,'&&'],[[6],[[7],[3,'banner']],[3,'rightArrow']],[[6],[[7],[3,'banner']],[3,'popup']]])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_3=true;
var x=['./pages/item/components/banner-atmosphere/banner-atmosphere.wxml'];d_[x[0]]={}
d_[x[0]]["afterDiscount"]=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var b=x[0]+':afterDiscount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner-atmosphere/banner-atmosphere.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["bubblePrice"]=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var b=x[0]+':bubblePrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner-atmosphere/banner-atmosphere.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,3,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["countDown"]=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var b=x[0]+':countDown'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner-atmosphere/banner-atmosphere.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["yushouPrice"]=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var b=x[0]+':yushouPrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner-atmosphere/banner-atmosphere.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,7,e,s,gg)){oB.wxVkey=1
var oD=_v()
_(oB,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
var cF=_v()
_(fE,cF)
if(_oz(z,10,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["isPlusPurchaseOnePrice"]=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var b=x[0]+':isPlusPurchaseOnePrice'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner-atmosphere/banner-atmosphere.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',165,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,166,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',167,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,168,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,169,e,s,gg)){cF.wxVkey=1
}
else{cF.wxVkey=2
var hG=_v()
_(cF,hG)
if(_oz(z,170,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
var cI=_oz(z,172,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,171,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],574,30)
hG.wxXCkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_3_1()
var lK=_n('view')
_rz(z,lK,'class',12,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',14,e,s,gg)
var aZ=_v()
_(oX,aZ)
var t1=_oz(z,16,e,s,gg)
var e2=_gd(x[0],t1,e_,d_)
if(e2){
var b3=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[0],86,22)
var lY=_v()
_(oX,lY)
if(_oz(z,17,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(aL,oX)
}
var tM=_v()
_(lK,tM)
if(_oz(z,18,e,s,gg)){tM.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',19,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,20,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,21,e,s,gg)){o6.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',22,e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,23,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
var o0=_oz(z,25,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],119,26)
}
else if(_oz(z,26,e,s,gg)){c8.wxVkey=2
}
c8.wxXCkey=1
_(o6,f7)
}
x5.wxXCkey=1
o6.wxXCkey=1
_(tM,o4)
}
var eN=_v()
_(lK,eN)
if(_oz(z,27,e,s,gg)){eN.wxVkey=1
var lCB=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var tEB=_n('view')
_rz(z,tEB,'class',30,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,31,e,s,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',32,e,s,gg)
var oHB=_v()
_(bGB,oHB)
var xIB=_oz(z,34,e,s,gg)
var oJB=_gd(x[0],xIB,e_,d_)
if(oJB){
var fKB=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
oHB.wxXCkey=3
oJB(fKB,fKB,oHB,gg)
gg.f=cur_globalf
}
else _w(xIB,x[0],151,30)
var cLB=_n('view')
_rz(z,cLB,'class',35,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,36,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,37,e,s,gg)){oNB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
_(bGB,cLB)
_(eFB,bGB)
}
else{eFB.wxVkey=2
var cOB=_v()
_(eFB,cOB)
if(_oz(z,38,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(eFB,oPB)
if(_oz(z,39,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
}
eFB.wxXCkey=1
_(lCB,tEB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,40,e,s,gg)){aDB.wxVkey=1
var lQB=_n('view')
_rz(z,lQB,'class',41,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,42,e,s,gg)){aRB.wxVkey=1
var tSB=_v()
_(aRB,tSB)
var eTB=_oz(z,44,e,s,gg)
var bUB=_gd(x[0],eTB,e_,d_)
if(bUB){
var oVB=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
tSB.wxXCkey=3
bUB(oVB,oVB,tSB,gg)
gg.f=cur_globalf
}
else _w(eTB,x[0],181,26)
}
else if(_oz(z,45,e,s,gg)){aRB.wxVkey=2
}
aRB.wxXCkey=1
_(aDB,lQB)
}
aDB.wxXCkey=1
_(eN,lCB)
}
var bO=_v()
_(lK,bO)
if(_oz(z,46,e,s,gg)){bO.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',47,e,s,gg)
var fYB=_n('view')
var cZB=_v()
_(fYB,cZB)
if(_oz(z,48,e,s,gg)){cZB.wxVkey=1
}
else if(_oz(z,49,e,s,gg)){cZB.wxVkey=2
var o2B=_v()
_(cZB,o2B)
var c3B=_oz(z,51,e,s,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,50,e,s,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],210,38)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,52,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
}
else{cZB.wxVkey=3
var a6B=_v()
_(cZB,a6B)
var t7B=_oz(z,54,e,s,gg)
var e8B=_gd(x[0],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,53,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[0],221,38)
}
cZB.wxXCkey=1
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,55,e,s,gg)){oXB.wxVkey=1
var o0B=_v()
_(oXB,o0B)
var xAC=_oz(z,57,e,s,gg)
var oBC=_gd(x[0],xAC,e_,d_)
if(oBC){
var fCC=_1z(z,56,e,s,gg) || {}
var cur_globalf=gg.f
o0B.wxXCkey=3
oBC(fCC,fCC,o0B,gg)
gg.f=cur_globalf
}
else _w(xAC,x[0],238,22)
}
oXB.wxXCkey=1
_(bO,xWB)
}
var oP=_v()
_(lK,oP)
if(_oz(z,58,e,s,gg)){oP.wxVkey=1
var cDC=_n('view')
_rz(z,cDC,'class',59,e,s,gg)
var oFC=_n('view')
_rz(z,oFC,'class',60,e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,61,e,s,gg)){cGC.wxVkey=1
var oHC=_v()
_(cGC,oHC)
var lIC=_oz(z,63,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,62,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],245,30)
}
else if(_oz(z,64,e,s,gg)){cGC.wxVkey=2
var eLC=_v()
_(cGC,eLC)
var bMC=_oz(z,66,e,s,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,65,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],248,30)
}
else{cGC.wxVkey=3
var oPC=_v()
_(cGC,oPC)
var fQC=_oz(z,68,e,s,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,67,e,s,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],251,30)
}
cGC.wxXCkey=1
_(cDC,oFC)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,69,e,s,gg)){hEC.wxVkey=1
var oTC=_n('view')
_rz(z,oTC,'class',70,e,s,gg)
var oVC=_v()
_(oTC,oVC)
var lWC=_oz(z,72,e,s,gg)
var aXC=_gd(x[0],lWC,e_,d_)
if(aXC){
var tYC=_1z(z,71,e,s,gg) || {}
var cur_globalf=gg.f
oVC.wxXCkey=3
aXC(tYC,tYC,oVC,gg)
gg.f=cur_globalf
}
else _w(lWC,x[0],257,22)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,73,e,s,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(hEC,oTC)
}
hEC.wxXCkey=1
_(oP,cDC)
}
var xQ=_v()
_(lK,xQ)
if(_oz(z,74,e,s,gg)){xQ.wxVkey=1
var eZC=_n('view')
var b1C=_v()
_(eZC,b1C)
if(_oz(z,75,e,s,gg)){b1C.wxVkey=1
var o2C=_mz(z,'view',['class',76,'style',1],[],e,s,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,78,e,s,gg)){x3C.wxVkey=1
}
var f5C=_n('view')
_rz(z,f5C,'class',79,e,s,gg)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,80,e,s,gg)){c6C.wxVkey=1
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,81,e,s,gg)){h7C.wxVkey=1
var o8C=_v()
_(h7C,o8C)
if(_oz(z,82,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
}
else{h7C.wxVkey=2
}
c6C.wxXCkey=1
h7C.wxXCkey=1
_(o2C,f5C)
var o4C=_v()
_(o2C,o4C)
if(_oz(z,83,e,s,gg)){o4C.wxVkey=1
}
x3C.wxXCkey=1
o4C.wxXCkey=1
_(b1C,o2C)
}
else if(_oz(z,84,e,s,gg)){b1C.wxVkey=2
var c9C=_mz(z,'view',['class',85,'style',1],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,87,e,s,gg)){o0C.wxVkey=1
}
var lAD=_v()
_(c9C,lAD)
if(_oz(z,88,e,s,gg)){lAD.wxVkey=1
var aBD=_v()
_(lAD,aBD)
if(_oz(z,89,e,s,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
}
o0C.wxXCkey=1
lAD.wxXCkey=1
_(b1C,c9C)
}
b1C.wxXCkey=1
_(xQ,eZC)
}
var oR=_v()
_(lK,oR)
if(_oz(z,90,e,s,gg)){oR.wxVkey=1
var tCD=_v()
_(oR,tCD)
if(_oz(z,91,e,s,gg)){tCD.wxVkey=1
var eDD=_v()
_(tCD,eDD)
if(_oz(z,92,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
}
tCD.wxXCkey=1
}
var fS=_v()
_(lK,fS)
if(_oz(z,93,e,s,gg)){fS.wxVkey=1
var bED=_mz(z,'banner-atmosphere-pg',['afterDiscount',94,'bind:onCountDownOver',1,'bind:onShowDiscountLayer',2,'bind:onShowGwfxTips',3,'fanxian',4,'linePrice',5,'pgBanner',6,'price',7,'priceLabel',8,'skinStyle',9],[],e,s,gg)
_(fS,bED)
}
var cT=_v()
_(lK,cT)
if(_oz(z,104,e,s,gg)){cT.wxVkey=1
var oFD=_mz(z,'view',['class',105,'style',1],[],e,s,gg)
var fID=_n('view')
_rz(z,fID,'class',107,e,s,gg)
var cJD=_v()
_(fID,cJD)
var hKD=_oz(z,109,e,s,gg)
var oLD=_gd(x[0],hKD,e_,d_)
if(oLD){
var cMD=_1z(z,108,e,s,gg) || {}
var cur_globalf=gg.f
cJD.wxXCkey=3
oLD(cMD,cMD,cJD,gg)
gg.f=cur_globalf
}
else _w(hKD,x[0],374,34)
var oND=_n('view')
_rz(z,oND,'class',110,e,s,gg)
var lOD=_v()
_(oND,lOD)
if(_oz(z,111,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(oND,aPD)
if(_oz(z,112,e,s,gg)){aPD.wxVkey=1
}
lOD.wxXCkey=1
aPD.wxXCkey=1
_(fID,oND)
_(oFD,fID)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,113,e,s,gg)){xGD.wxVkey=1
}
var oHD=_v()
_(oFD,oHD)
if(_oz(z,114,e,s,gg)){oHD.wxVkey=1
var tQD=_v()
_(oHD,tQD)
if(_oz(z,115,e,s,gg)){tQD.wxVkey=1
}
tQD.wxXCkey=1
}
xGD.wxXCkey=1
oHD.wxXCkey=1
_(cT,oFD)
}
var hU=_v()
_(lK,hU)
if(_oz(z,116,e,s,gg)){hU.wxVkey=1
var eRD=_n('view')
_rz(z,eRD,'class',117,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,118,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
var xUD=_oz(z,120,e,s,gg)
var oVD=_gd(x[0],xUD,e_,d_)
if(oVD){
var fWD=_1z(z,119,e,s,gg) || {}
var cur_globalf=gg.f
oTD.wxXCkey=3
oVD(fWD,fWD,oTD,gg)
gg.f=cur_globalf
}
else _w(xUD,x[0],415,30)
bSD.wxXCkey=1
_(hU,eRD)
}
var oV=_v()
_(lK,oV)
if(_oz(z,121,e,s,gg)){oV.wxVkey=1
var cXD=_mz(z,'view',['class',122,'style',1],[],e,s,gg)
var oZD=_n('view')
var c1D=_v()
_(oZD,c1D)
if(_oz(z,124,e,s,gg)){c1D.wxVkey=1
}
else{c1D.wxVkey=2
var o2D=_v()
_(c1D,o2D)
if(_oz(z,125,e,s,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
}
c1D.wxXCkey=1
_(cXD,oZD)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,126,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
_(oV,cXD)
}
var cW=_v()
_(lK,cW)
if(_oz(z,127,e,s,gg)){cW.wxVkey=1
var l3D=_n('view')
_rz(z,l3D,'class',128,e,s,gg)
var t5D=_n('view')
_rz(z,t5D,'class',129,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,130,e,s,gg)){e6D.wxVkey=1
var b7D=_v()
_(e6D,b7D)
var o8D=_oz(z,132,e,s,gg)
var x9D=_gd(x[0],o8D,e_,d_)
if(x9D){
var o0D=_1z(z,131,e,s,gg) || {}
var cur_globalf=gg.f
b7D.wxXCkey=3
x9D(o0D,o0D,b7D,gg)
gg.f=cur_globalf
}
else _w(o8D,x[0],467,30)
}
else if(_oz(z,133,e,s,gg)){e6D.wxVkey=2
var fAE=_v()
_(e6D,fAE)
var cBE=_oz(z,135,e,s,gg)
var hCE=_gd(x[0],cBE,e_,d_)
if(hCE){
var oDE=_1z(z,134,e,s,gg) || {}
var cur_globalf=gg.f
fAE.wxXCkey=3
hCE(oDE,oDE,fAE,gg)
gg.f=cur_globalf
}
else _w(cBE,x[0],470,30)
}
else{e6D.wxVkey=3
var cEE=_v()
_(e6D,cEE)
var oFE=_oz(z,137,e,s,gg)
var lGE=_gd(x[0],oFE,e_,d_)
if(lGE){
var aHE=_1z(z,136,e,s,gg) || {}
var cur_globalf=gg.f
cEE.wxXCkey=3
lGE(aHE,aHE,cEE,gg)
gg.f=cur_globalf
}
else _w(oFE,x[0],473,30)
}
e6D.wxXCkey=1
_(l3D,t5D)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,138,e,s,gg)){a4D.wxVkey=1
var tIE=_v()
_(a4D,tIE)
var eJE=_oz(z,140,e,s,gg)
var bKE=_gd(x[0],eJE,e_,d_)
if(bKE){
var oLE=_1z(z,139,e,s,gg) || {}
var cur_globalf=gg.f
tIE.wxXCkey=3
bKE(oLE,oLE,tIE,gg)
gg.f=cur_globalf
}
else _w(eJE,x[0],479,22)
}
a4D.wxXCkey=1
_(cW,l3D)
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
fS.wxXCkey=3
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(r,lK)
var hG=_v()
_(r,hG)
if(_oz(z,141,e,s,gg)){hG.wxVkey=1
var xME=_n('view')
_rz(z,xME,'class',142,e,s,gg)
var fOE=_v()
_(xME,fOE)
var cPE=_oz(z,144,e,s,gg)
var hQE=_gd(x[0],cPE,e_,d_)
if(hQE){
var oRE=_1z(z,143,e,s,gg) || {}
var cur_globalf=gg.f
fOE.wxXCkey=3
hQE(oRE,oRE,fOE,gg)
gg.f=cur_globalf
}
else _w(cPE,x[0],501,26)
var oNE=_v()
_(xME,oNE)
if(_oz(z,145,e,s,gg)){oNE.wxVkey=1
var cSE=_n('view')
_rz(z,cSE,'class',146,e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,147,e,s,gg)){oTE.wxVkey=1
var lUE=_v()
_(oTE,lUE)
if(_oz(z,148,e,s,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
}
else if(_oz(z,149,e,s,gg)){oTE.wxVkey=2
}
oTE.wxXCkey=1
_(oNE,cSE)
}
oNE.wxXCkey=1
_(hG,xME)
}
var oH=_v()
_(r,oH)
if(_oz(z,150,e,s,gg)){oH.wxVkey=1
var aVE=_mz(z,'view',['class',151,'style',1],[],e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,153,e,s,gg)){tWE.wxVkey=1
}
var eXE=_n('view')
var bYE=_v()
_(eXE,bYE)
if(_oz(z,154,e,s,gg)){bYE.wxVkey=1
}
else{bYE.wxVkey=2
var oZE=_v()
_(bYE,oZE)
var x1E=_oz(z,156,e,s,gg)
var o2E=_gd(x[0],x1E,e_,d_)
if(o2E){
var f3E=_1z(z,155,e,s,gg) || {}
var cur_globalf=gg.f
oZE.wxXCkey=3
o2E(f3E,f3E,oZE,gg)
gg.f=cur_globalf
}
else _w(x1E,x[0],535,38)
}
bYE.wxXCkey=1
_(aVE,eXE)
var c4E=_n('view')
_rz(z,c4E,'class',157,e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,158,e,s,gg)){h5E.wxVkey=1
var o6E=_v()
_(h5E,o6E)
var c7E=function(l9E,o8E,a0E,gg){
var eBF=_v()
_(a0E,eBF)
if(_oz(z,161,l9E,o8E,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
return a0E
}
o6E.wxXCkey=2
_2z(z,159,c7E,e,s,gg,o6E,'item','index','index')
}
else{h5E.wxVkey=2
var bCF=_v()
_(h5E,bCF)
if(_oz(z,162,e,s,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(h5E,oDF)
if(_oz(z,163,e,s,gg)){oDF.wxVkey=1
}
bCF.wxXCkey=1
oDF.wxXCkey=1
}
h5E.wxXCkey=1
_(aVE,c4E)
tWE.wxXCkey=1
_(oH,aVE)
}
var cI=_v()
_(r,cI)
if(_oz(z,173,e,s,gg)){cI.wxVkey=1
var xEF=_mz(z,'view',['class',174,'style',1],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,176,e,s,gg)){oFF.wxVkey=1
var fGF=_v()
_(oFF,fGF)
var cHF=_oz(z,178,e,s,gg)
var hIF=_gd(x[0],cHF,e_,d_)
if(hIF){
var oJF=_1z(z,177,e,s,gg) || {}
var cur_globalf=gg.f
fGF.wxXCkey=3
hIF(oJF,oJF,fGF,gg)
gg.f=cur_globalf
}
else _w(cHF,x[0],581,22)
}
else{oFF.wxVkey=2
var cKF=_n('view')
_rz(z,cKF,'class',179,e,s,gg)
var lMF=_n('view')
_rz(z,lMF,'class',180,e,s,gg)
var aNF=_n('view')
_rz(z,aNF,'class',181,e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,182,e,s,gg)){tOF.wxVkey=1
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,183,e,s,gg)){ePF.wxVkey=1
}
tOF.wxXCkey=1
ePF.wxXCkey=1
_(lMF,aNF)
var bQF=_v()
_(lMF,bQF)
var oRF=_oz(z,185,e,s,gg)
var xSF=_gd(x[0],oRF,e_,d_)
if(xSF){
var oTF=_1z(z,184,e,s,gg) || {}
var cur_globalf=gg.f
bQF.wxXCkey=3
xSF(oTF,oTF,bQF,gg)
gg.f=cur_globalf
}
else _w(oRF,x[0],594,26)
_(cKF,lMF)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,186,e,s,gg)){oLF.wxVkey=1
}
oLF.wxXCkey=1
_(oFF,cKF)
}
var fUF=_n('view')
_rz(z,fUF,'class',187,e,s,gg)
var hWF=_mz(z,'view',['bindtap',188,'class',1,'data-url',2],[],e,s,gg)
var oXF=_v()
_(hWF,oXF)
if(_oz(z,191,e,s,gg)){oXF.wxVkey=1
}
oXF.wxXCkey=1
_(fUF,hWF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,192,e,s,gg)){cVF.wxVkey=1
}
cVF.wxXCkey=1
_(xEF,fUF)
oFF.wxXCkey=1
_(cI,xEF)
}
var oJ=_v()
_(r,oJ)
if(_oz(z,193,e,s,gg)){oJ.wxVkey=1
var cYF=_mz(z,'view',['class',194,'style',1],[],e,s,gg)
var oZF=_n('view')
_rz(z,oZF,'class',196,e,s,gg)
var a2F=_n('view')
_rz(z,a2F,'class',197,e,s,gg)
var t3F=_v()
_(a2F,t3F)
if(_oz(z,198,e,s,gg)){t3F.wxVkey=1
}
else{t3F.wxVkey=2
var e4F=_v()
_(t3F,e4F)
var b5F=_oz(z,200,e,s,gg)
var o6F=_gd(x[0],b5F,e_,d_)
if(o6F){
var x7F=_1z(z,199,e,s,gg) || {}
var cur_globalf=gg.f
e4F.wxXCkey=3
o6F(x7F,x7F,e4F,gg)
gg.f=cur_globalf
}
else _w(b5F,x[0],627,38)
}
t3F.wxXCkey=1
_(oZF,a2F)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,201,e,s,gg)){l1F.wxVkey=1
}
l1F.wxXCkey=1
_(cYF,oZF)
var o8F=_n('view')
_rz(z,o8F,'class',202,e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,203,e,s,gg)){f9F.wxVkey=1
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,204,e,s,gg)){c0F.wxVkey=1
}
f9F.wxXCkey=1
c0F.wxXCkey=1
_(cYF,o8F)
_(oJ,cYF)
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/banner-atmosphere/banner-atmosphere.wxml'] = [$gwx25_XC_3, './pages/item/components/banner-atmosphere/banner-atmosphere.wxml'];else __wxAppCode__['pages/item/components/banner-atmosphere/banner-atmosphere.wxml'] = $gwx25_XC_3( './pages/item/components/banner-atmosphere/banner-atmosphere.wxml' );
	;__wxRoute = "pages/item/components/banner-atmosphere/banner-atmosphere";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/banner-atmosphere/banner-atmosphere.js";define("pages/item/components/banner-atmosphere/banner-atmosphere.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},n=require("../../../../bases/component.js"),r=t(require("../../../../common/fe_helper")),i=require("../../common/js/util/util"),o=t(require("../../common/constants/stream-constants.js")),a=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/js/behaviors/component.js")),s=null,u={1003:o.CLICK_PYBY,1004:o.CLICK_EDP};new n.JDComponent({properties:{skinStyle:String,banner:Object,fanxian:Object,priceLabel:String,priceInfo:Object,earnestPrice:String,newerPrice:String,afterDiscount:Object,domainData:Object,wxappType:String},behaviors:[a.default],data:{isPingouXcx:i.ENV.isPingouXcx,timeObj:{}},observers:{banner:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(s&&(this.$clearTimeout(s),this.setData({timeObj:{}})),t.remain>0){var e=parseInt(r.getServerTime()/1e3)+parseInt(t.remain);this.initTimer(e)}}},attached:function(){this.page=getCurrentPages().pop()},methods:{initTimer:function(t){var e=this,n=parseInt(r.getServerTime()/1e3),o=t-n;o<=0?this.nextStatUpdate():(this.setData({timeObj:(0,i.getTimeDetail)(o)}),s=this.$setTimeout(function(){e.initTimer(t)},1e3,this.page))},onShowModalTip:function(t){this.triggerEvent("onShowModalTip",t)},onCountDownOver:function(){this.triggerEvent("countDownOver")},onShowGwfxTips:function(){this.triggerEvent("onShowGwfxTips")},onShowDiscountLayer:function(){this.triggerEvent("onShowDiscountLayer")},onGoActiveEntry:function(t){var e=t.currentTarget.dataset.tourl;e&&(0,i.gotoUrl)(this,{url:e})},onViewRule:function(t){var e=t.currentTarget.dataset.tourl;e&&(0,i.gotoUrl)(this,{url:e})},onShowPriceInfo:function(){this.triggerEvent("onShowPriceInfo")},showLayer:function(t){var e=t.currentTarget.dataset.type;i.ZwReport.click({pageId:o.PAGEID,eid:u[e],eparam:{mainskuid:this.data.domainData.skuInfo.skuId.toString()}}),this.triggerEvent("showCheapLayer")},baiyiJump:function(t){var e=t.currentTarget.dataset.url;e&&(0,i.gotoUrl)(this,{url:e})},nextStatUpdate:function(){var t=this.data.banner,n={};t.nextStageBanner&&(n.isSkill=!0,this.setData({banner:e({},t,t.nextStageBanner,{nextStageBanner:null})})),this.triggerEvent("countDownOver",n)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/banner-atmosphere/banner-atmosphere.js'});require("pages/item/components/banner-atmosphere/banner-atmosphere.js");$gwx25_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_4 || [];
function gz$gwx25_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tagBlock'])
Z([3,'onTagBlockClick'])
Z([a,[3,'sale_tag_block '],[[6],[[7],[3,'item']],[3,'classDesc']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'jump']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'calcStyle']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'jumpArrow']])
Z([3,'sale-info'])
Z([3,'sale-first-line'])
Z([[6],[[7],[3,'banner']],[3,'beforePrice']])
Z([[6],[[7],[3,'banner']],[3,'afterPrice']])
Z([[8],'item',[[7],[3,'item']]])
Z(z[0])
Z([[6],[[7],[3,'banner']],[3,'afterPriceDown']])
Z(z[11])
Z(z[0])
Z([3,'index'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_4=true;
var x=['./pages/item/components/banner/banner.wxml'];d_[x[0]]={}
d_[x[0]]["tagBlock"]=function(e,s,r,gg){
var z=gz$gwx25_XC_4_1()
var b=x[0]+':tagBlock'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/banner/banner.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-jump',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_4_1()
var oBG=_n('view')
_rz(z,oBG,'class',7,e,s,gg)
var cCG=_n('view')
_rz(z,cCG,'class',8,e,s,gg)
var oDG=_v()
_(cCG,oDG)
if(_oz(z,9,e,s,gg)){oDG.wxVkey=1
}
var lEG=_v()
_(cCG,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_v()
_(bIG,xKG)
var oLG=_oz(z,12,eHG,tGG,gg)
var fMG=_gd(x[0],oLG,e_,d_)
if(fMG){
var cNG=_1z(z,11,eHG,tGG,gg) || {}
var cur_globalf=gg.f
xKG.wxXCkey=3
fMG(cNG,cNG,xKG,gg)
gg.f=cur_globalf
}
else _w(oLG,x[0],46,34)
return bIG
}
lEG.wxXCkey=2
_2z(z,10,aFG,e,s,gg,lEG,'item','index','')
oDG.wxXCkey=1
_(oBG,cCG)
var hOG=_v()
_(oBG,hOG)
var oPG=function(oRG,cQG,lSG,gg){
var tUG=_v()
_(lSG,tUG)
var eVG=_oz(z,15,oRG,cQG,gg)
var bWG=_gd(x[0],eVG,e_,d_)
if(bWG){
var oXG=_1z(z,14,oRG,cQG,gg) || {}
var cur_globalf=gg.f
tUG.wxXCkey=3
bWG(oXG,oXG,tUG,gg)
gg.f=cur_globalf
}
else _w(eVG,x[0],56,49)
return lSG
}
hOG.wxXCkey=2
_2z(z,13,oPG,e,s,gg,hOG,'item','index','')
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/banner/banner.wxml'] = [$gwx25_XC_4, './pages/item/components/banner/banner.wxml'];else __wxAppCode__['pages/item/components/banner/banner.wxml'] = $gwx25_XC_4( './pages/item/components/banner/banner.wxml' );
	;__wxRoute = "pages/item/components/banner/banner";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/banner/banner.js";define("pages/item/components/banner/banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../common/js/behaviors/component.js")),a=require("../../common/js/util/util.js"),n=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../common/constants/ptag-constants.js"));new t.JDComponent({properties:{jdBaseData:Object,jxBaseData:Object,bannerData:Object},behaviors:[e.default],data:{banner:null,baseData:null,env:"jd"},observers:{jdBaseData:function(t){t&&t.bannerType&&!this.data.banner&&(this.initBanner({baseData:t}),this.exposureReport())},jxBaseData:function(t){t&&t.bannerType&&!this.data.banner&&(this.initBanner({isJx:!0,baseData:t}),this.exposureReport())}},methods:{initBanner:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.isJx,a=t.baseData;this.setData({banner:this.injectStyle(this.data.bannerData),baseData:a,env:e?"jx":"jd"})},injectStyle:function(t){var e=this,n=t.afterPrice||[],r=t.afterPriceDown||[];return n.concat(r).forEach(function(t){e.injectDetailData(t),Object.assign(t,{calcStyle:(0,a.object2style)(e.calcStyleObj(t)),classDesc:e.classDesc(t)})}),t},calcStyleObj:function(t){var e={};return t.btnColor&&(e.color=t.btnColor),t.btnBgColor&&(e.background=t.btnBgColor),e},classDesc:function(t){var e=[];return t.price&&t.btnBgColor&&e.push("coupon"),t.price||e.push("text"),e.join(" ")},injectDetailData:function(t){t.price&&(t.afterPrice||"fPromoComb"!=t.jump||(t.jumpArrow=!0),t.btnColor||(t.btnColor="#FF4142"),t.btnBgColor||(t.btnBgColor="#fff"))},onTagBlockClick:function(t){var e=(0,a.getEventDataset)(t).jump;e&&this.jumpFloorMap(e)},jumpFloorMap:function(t){"fPromoComb"==t&&this.triggerEvent("onShowDiscountLayer"),"17"==this.data.baseData.bannerType&&a.reporter.reportClick(n.CLICK_PRICE_FLOOR_BYBT_COUPON_PRICE)},exposureReport:function(){"17"==this.data.baseData.bannerType&&a.reporter.reportExposure(n.EXP_PRICE_FLOOR_BYBT_COUPON_PRICE)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/banner/banner.js'});require("pages/item/components/banner/banner.js");$gwx25_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_5 || [];
function gz$gwx25_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'entry'])
Z([[7],[3,'loopArray']])
Z(z[0])
Z([[2,'?:'],[[7],[3,'skinStyle']],[1,'onHandleFeedback'],[1,'']])
Z([3,'review_item common_margin_left common_padding_right'])
Z([[6],[[7],[3,'entry']],[3,'guid']])
Z([[6],[[7],[3,'entry']],[3,'orderId']])
Z([[6],[[7],[3,'entry']],[3,'referenceId']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isPingouXcx']]],[[2,'=='],[[6],[[7],[3,'entry']],[3,'userLevelName']],[1,'PLUS会员']]])
Z([3,'content'])
Z([[6],[[7],[3,'entry']],[3,'contentClass']])
Z([[6],[[7],[3,'entry']],[3,'contentExpand']])
Z([[6],[[7],[3,'entry']],[3,'contentFold']])
Z([[2,'||'],[[6],[[6],[[7],[3,'entry']],[3,'thumbs']],[3,'length']],[[6],[[6],[[7],[3,'entry']],[3,'videos']],[3,'length']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'entry']],[3,'carType']]]],[[6],[[6],[[7],[3,'entry']],[3,'carType']],[3,'brandName']]],[[6],[[6],[[7],[3,'entry']],[3,'carType']],[3,'seriesName']]])
Z([[2,'!'],[[6],[[7],[3,'property']],[3,'isEvaluationCannotResponse']]])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_5=true;
var x=['./pages/item/components/comment-item/comment-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_5_1()
var oZG=_v()
_(r,oZG)
var f1G=function(h3G,c2G,o4G,gg){
var o6G=_mz(z,'view',['bindtap',4,'class',1,'data-guid',2,'data-orderid',3,'data-productid',4],[],h3G,c2G,gg)
var l7G=_v()
_(o6G,l7G)
if(_oz(z,9,h3G,c2G,gg)){l7G.wxVkey=1
}
var e0G=_n('view')
_rz(z,e0G,'class',10,h3G,c2G,gg)
var oBH=_n('view')
_rz(z,oBH,'class',11,h3G,c2G,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,12,h3G,c2G,gg)){xCH.wxVkey=1
}
var oDH=_v()
_(oBH,oDH)
if(_oz(z,13,h3G,c2G,gg)){oDH.wxVkey=1
}
xCH.wxXCkey=1
oDH.wxXCkey=1
_(e0G,oBH)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,14,h3G,c2G,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
_(o6G,e0G)
var a8G=_v()
_(o6G,a8G)
if(_oz(z,15,h3G,c2G,gg)){a8G.wxVkey=1
}
var t9G=_v()
_(o6G,t9G)
if(_oz(z,16,h3G,c2G,gg)){t9G.wxVkey=1
}
l7G.wxXCkey=1
a8G.wxXCkey=1
t9G.wxXCkey=1
_(o4G,o6G)
return o4G
}
oZG.wxXCkey=2
_2z(z,2,f1G,e,s,gg,oZG,'entry','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/comment-item/comment-item.wxml'] = [$gwx25_XC_5, './pages/item/components/comment-item/comment-item.wxml'];else __wxAppCode__['pages/item/components/comment-item/comment-item.wxml'] = $gwx25_XC_5( './pages/item/components/comment-item/comment-item.wxml' );
	;__wxRoute = "pages/item/components/comment-item/comment-item";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/comment-item/comment-item.js";define("pages/item/components/comment-item/comment-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(t[o]=n[o])}return t},e=require("../../../../bases/component.js"),n=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../common/fe_helper.js")),r=require("../../common/js/util/util");new e.JDComponent({properties:{skinStyle:String,entries:Array,property:Object},behaviors:[],data:{isPingouXcx:r.ENV.isPingouXcx,loopArray:[]},observers:{entries:function(t){this._createData()}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{_createData:function(){var e=this,n=this.data.entries,o=(void 0===n?[]:n).map(function(e,n){return t({},e,{contentClass:"content__text",contentExpand:!1,contentFold:!1})});this.setData({loopArray:o},function(){e._setShowAll()})},_setShowAll:function(){var t=this,e=this.data.loopArray;this.createSelectorQuery().selectAll(".content__text").boundingClientRect(function(n){n.forEach(function(t,n){t.height>130&&(e[n].contentClass="content__text hide",e[n].contentExpand=!0,e[n].contentFold=!1)}),t.setData({loopArray:e})}).exec()},onPreviewImage:function(t){var e=this.data.entries,r=t.currentTarget.dataset,a=r.commIdx,i=r.imgIdx,c=e[a]&&e[a].thumbs&&e[a].thumbs.map(function(t){return o.getImg(t,750,1500)});c&&c.length&&n.default.previewImage({current:c[i],urls:c})},onPreviewVideo:function(t){var e=t.currentTarget.dataset.url;!("wifi"==getApp().networkType)&&this.data.skinStyle&&this.triggerEvent("onShowVideoToast"),this.triggerEvent("onPreviewVideo",{url:e})},onHandleFeedback:function(t){var e=t.currentTarget.dataset,n=e.productid,o=e.orderid,a=e.guid;(0,r.gotoUrl)(this,{url:"https://comment.m.jd.com/commentDetail/index.html?PTAG=37287.3.1&productid="+n+"&guid="+a+"&orderid="+o})},onHandleShowAll:function(t){var e=t.currentTarget.dataset.index,n=this.data.loopArray;n[e].contentClass="content__text",n[e].contentExpand=!1,n[e].contentFold=!0,this.setData({loopArray:n})},onHandleShowBack:function(t){var e=t.currentTarget.dataset.index,n=this.data.loopArray;n[e].contentClass="content__text hide",n[e].contentExpand=!0,n[e].contentFold=!1,this.setData({loopArray:n})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/comment-item/comment-item.js'});require("pages/item/components/comment-item/comment-item.js");$gwx25_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_6 || [];
function gz$gwx25_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'part-comment '],[[2,'?:'],[[7],[3,'isShowPopup']],[1,'show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'showPopupAnimEnd']],[1,'no-transform'],[[2,'?:'],[[7],[3,'isShowPopupAnim']],[1,'anim-in'],[1,'']]],[3,' '],[[7],[3,'skinStyle']]])
Z([3,'partComment'])
Z([a,[3,'padding-top: '],[[2,'+'],[[2,'||'],[[7],[3,'navHeight']],[1,0]],[1,45]],[3,'px;']])
Z([3,'review-header radius_bottom common_padding_right'])
Z([3,'idx'])
Z([3,'entry'])
Z([[7],[3,'entries']])
Z(z[4])
Z([[2,'&&'],[[6],[[7],[3,'entry']],[3,'countStr']],[[2,'!=='],[[6],[[7],[3,'entry']],[3,'countStr']],[1,'0']]])
Z([3,'onSwitchTab'])
Z([[2,'?:'],[[2,'?:'],[[7],[3,'rid']],[[2,'=='],[[6],[[7],[3,'entry']],[3,'rid']],[[7],[3,'rid']]],[[2,'=='],[[7],[3,'curIdx']],[[7],[3,'idx']]]],[1,'review-header__tab review-header__tab--cur'],[1,'review-header__tab']])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'entry']],[3,'rid']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'idx']],[1,1]],[[2,'||'],[[2,'!'],[[7],[3,'skinStyle']]],[[2,'!=='],[[7],[3,'idx']],[1,0]]]])
Z([[7],[3,'showAllTabs']])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[4])
Z([3,'review-list'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'curIdx']],[[7],[3,'idx']]],[1,'display:block;'],[1,'']])
Z([[6],[[7],[3,'entry']],[3,'hasError']])
Z([3,'review-list__group'])
Z([[2,'&&'],[[6],[[7],[3,'entry']],[3,'list']],[[2,'>'],[[6],[[6],[[7],[3,'entry']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'onPreviewVideo'])
Z([3,'onShowVideoToast'])
Z([[6],[[7],[3,'entry']],[3,'list']])
Z([[7],[3,'property']])
Z(z[0][6])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isInit']]],[[2,'=='],[[6],[[7],[3,'entry']],[3,'count']],[1,0]]])
Z([[6],[[7],[3,'entry']],[3,'hasMore']])
Z([[6],[[6],[[7],[3,'entry']],[3,'foldList']],[3,'length']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'entry']],[3,'count']],[1,0]],[[6],[[6],[[7],[3,'entry']],[3,'foldList']],[3,'length']]])
Z([3,'review-list_hidden--content'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'entry']],[3,'foldList']],[3,'length']],[[7],[3,'skinStyle']]])
Z([[6],[[7],[3,'entry']],[3,'foldStatus']])
Z(z[31])
Z([[2,'!'],[[6],[[7],[3,'entry']],[3,'foldStatus']]])
Z(z[24])
Z(z[25])
Z([[6],[[7],[3,'entry']],[3,'foldList']])
Z(z[27])
Z(z[0][6])
Z([[7],[3,'showVideo']])
Z([[7],[3,'videoToastShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_6=true;
var x=['./pages/item/components/comment-page/comment-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_6_1()
var cFH=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var cIH=_n('view')
_rz(z,cIH,'class',3,e,s,gg)
var lKH=_v()
_(cIH,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_v()
_(bOH,xQH)
if(_oz(z,8,eNH,tMH,gg)){xQH.wxVkey=1
var oRH=_mz(z,'view',['catchtap',9,'class',1,'data-index',2,'data-rid',3],[],eNH,tMH,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,13,eNH,tMH,gg)){fSH.wxVkey=1
}
fSH.wxXCkey=1
_(xQH,oRH)
}
xQH.wxXCkey=1
return bOH
}
lKH.wxXCkey=2
_2z(z,6,aLH,e,s,gg,lKH,'entry','idx','idx')
var oJH=_v()
_(cIH,oJH)
if(_oz(z,14,e,s,gg)){oJH.wxVkey=1
}
oJH.wxXCkey=1
_(cFH,cIH)
var cTH=_v()
_(cFH,cTH)
var hUH=function(cWH,oVH,oXH,gg){
var aZH=_mz(z,'view',['class',19,'style',1],[],cWH,oVH,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,21,cWH,oVH,gg)){t1H.wxVkey=1
}
else{t1H.wxVkey=2
var e2H=_n('view')
_rz(z,e2H,'class',22,cWH,oVH,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,23,cWH,oVH,gg)){b3H.wxVkey=1
var o6H=_mz(z,'comment-item',['bind:onPreviewVideo',24,'bind:onShowVideoToast',1,'entries',2,'property',3,'skinStyle',4],[],cWH,oVH,gg)
_(b3H,o6H)
}
var o4H=_v()
_(e2H,o4H)
if(_oz(z,29,cWH,oVH,gg)){o4H.wxVkey=1
}
else{o4H.wxVkey=2
var f7H=_v()
_(o4H,f7H)
if(_oz(z,30,cWH,oVH,gg)){f7H.wxVkey=1
}
else{f7H.wxVkey=2
var c8H=_v()
_(f7H,c8H)
if(_oz(z,31,cWH,oVH,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
}
f7H.wxXCkey=1
}
var x5H=_v()
_(e2H,x5H)
if(_oz(z,32,cWH,oVH,gg)){x5H.wxVkey=1
var h9H=_n('view')
_rz(z,h9H,'class',33,cWH,oVH,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,34,cWH,oVH,gg)){o0H.wxVkey=1
var oBI=_v()
_(o0H,oBI)
if(_oz(z,35,cWH,oVH,gg)){oBI.wxVkey=1
}
oBI.wxXCkey=1
}
else if(_oz(z,36,cWH,oVH,gg)){o0H.wxVkey=2
}
var cAI=_v()
_(h9H,cAI)
if(_oz(z,37,cWH,oVH,gg)){cAI.wxVkey=1
var lCI=_mz(z,'comment-item',['bind:onPreviewVideo',38,'bind:onShowVideoToast',1,'entries',2,'property',3,'skinStyle',4],[],cWH,oVH,gg)
_(cAI,lCI)
}
o0H.wxXCkey=1
cAI.wxXCkey=1
cAI.wxXCkey=3
_(x5H,h9H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
o4H.wxXCkey=1
x5H.wxXCkey=1
x5H.wxXCkey=3
_(t1H,e2H)
}
t1H.wxXCkey=1
t1H.wxXCkey=3
_(oXH,aZH)
return oXH
}
cTH.wxXCkey=4
_2z(z,17,hUH,e,s,gg,cTH,'entry','idx','idx')
var hGH=_v()
_(cFH,hGH)
if(_oz(z,43,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(cFH,oHH)
if(_oz(z,44,e,s,gg)){oHH.wxVkey=1
}
hGH.wxXCkey=1
oHH.wxXCkey=1
_(r,cFH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/comment-page/comment-page.wxml'] = [$gwx25_XC_6, './pages/item/components/comment-page/comment-page.wxml'];else __wxAppCode__['pages/item/components/comment-page/comment-page.wxml'] = $gwx25_XC_6( './pages/item/components/comment-page/comment-page.wxml' );
	;__wxRoute = "pages/item/components/comment-page/comment-page";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/comment-page/comment-page.js";define("pages/item/components/comment-page/comment-page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}var e=require("../../../../bases/component.js"),o=t(require("../../../../common/fe_helper.js")),a=require("../../common/js/util/util"),r=t(require("../../common/constants/ptag-constants")),n=require("../../common/js/model/base-model.js"),i={count:0,countStr:"-",list:[],foldList:[],foldStatus:!0,hasFoldMore:!0,curFoldPage:0,curPage:0,loading:!1,hasMore:!0,scrollTop:0,showTopBtn:!1,hasError:!1};new e.JDComponent({properties:{skinStyle:String,popupLayerObj:Object,skuId:String,commentRid:String,initChecked:Boolean,navHeight:Number,property:Object},data:{isPingouXcx:a.ENV.isPingouXcx,isShowPopup:!1,isShowPopupAnim:!1,showPopupAnimEnd:!1,isInit:!0,entries:[],defaultNum:"",curIdx:0,showVideo:!1,videoUrl:"",showAllTabs:!1,toggleTabs:!1,goodRate:"100",totalStr:"",rid:"",sku:"",checked:!1,statusBarHeight:0,videoHeight:0,videoToastShow:!1},observers:{popupLayerObj:function(t){t&&this._observeFlagChange(t.show)}},created:function(){},attached:function(){var t=this,e=getCurrentPages().length;this.page=getCurrentPages()[e-1],this._pageReachBottomFunc||(this._pageReachBottomFunc=this.page.onReachBottom),this.page.onReachBottom=function(){if(t._pageReachBottomFunc&&t._pageReachBottomFunc(),t.data.popupLayerObj&&t.data.popupLayerObj.show){var e=t.data,o=e.curIdx,a=e.entries;if(a[o]){if(a[o].curPage>=19)return a[o].hasMore=!1,void t.setData({entries:a});a[o].curPage++,t._getData({curIdx:o})}}}},ready:function(){},moved:function(){},detached:function(){},methods:{_observeFlagChange:function(t){var e=this;if(t){this.setData({isShowPopup:!0}),this.$setTimeout(function(){e.setData({isShowPopupAnim:!0}),e.$setTimeout(function(){e.setData({showPopupAnimEnd:!0})},500)},100);var o=this.data,a=o.commentRid,r=o.rid,n=o.skuId,i=o.sku;a==r&&n==i||this._initData()}else this.setData({isShowPopup:!1,isShowPopupAnim:!1,showPopupAnimEnd:!1})},_initData:function(){var t=[{name:"全部",type:0},{name:"最新",type:9},{name:"好评",type:3},{name:"中评",type:2},{name:"差评",type:1},{name:"视频晒单",type:7},{name:"有图",type:4}];t.forEach(function(t){return Object.assign(t,i)});var e=this.data,o=e.commentRid,a=e.rid,r=e.skuId,n=e.sku;o!=a&&this.setData({checked:!1}),r!=n?(n?this.setData({rid:""}):this.setData({rid:o}),this.setData({sku:r})):this.setData({rid:o}),this.setData({entries:t}),this._getData({skuId:r,rid:o})},_processReviewItem:function(t){var e=Object.assign({},t);return e.postTime=e.creationTime.substr(0,10),e.skuDesc=(e.productColor+" "+e.productSize).trim(),e.thumbs=e.images?e.images.map(function(t){var e=t.imgUrl.replace(/\/n\d{1,2}\//i,"/n8/");return o.getImg(e,160,160)}):[],e.videos=e.videos?e.videos.map(function(t){var e=t.mainUrl.replace(/\/n\d{1,2}\//i,"/n8/");return{imgUrl:o.getImg(e,160,160),videoUrl:t.remark}}):[],e.userImageUrl="misc.360buyimg.com/user/myjd-2015/css/i/peisong.jpg"==e.userImageUrl?"https://img11.360buyimg.com/jdphoto/s40x40_jfs/t1/25255/18/10701/1678/5c89f892E78c04688/684d63c0d68e39b1.png":"https://"+e.userImageUrl,e.replyCount="0"==e.replyCount?"":e.replyCount,e},_updateCount:function(t,e){return e[0].count=t.CommentCount,e[0].countStr=t.CommentCountStr,e[1].count=e[0].count,e[1].countStr=e[0].countStr,e[2].count=t.GoodCount,e[2].countStr=t.GoodCountStr,e[3].count=t.GeneralCount,e[3].countStr=t.GeneralCountStr,e[4].count=t.PoorCount,e[4].countStr=t.PoorCountStr,e[5].count=t.VideoCount,e[5].countStr=t.VideoCountStr,e[6].count=t.ShowCount,e[6].countStr=t.ShowCountStr,{entries:e,defaultNum:t.DefaultGoodCountStr,goodRate:t.GoodRateShow}},_getFoldComment:function(t,e){var o=this,i=this.data,s=i.sku,u=i.checked;(0,n.getFoldCommentList)(t.type,t.curFoldPage,s,u,this.data.property.bbtf).then(function(n){if(n&&n.comments){var i=n.comments.map(function(t){return o._processReviewItem(t)});a.reporter.reportExposure(r.EXP_DETAIL_FOLD_COMMENT),t.foldList=t.foldList.concat(i),t.hasFoldMore=n.maxPage?t.curFoldPage+1<n.maxPage:10===i.length,t.loading=!1,t.curFoldPage++;var s=o.data.entries;s[e]=t,o.setData({entries:s})}}).catch(function(t){console.error("err foldComment",t)})},_getData:function(t){var e=this,o=this.data.sku||t.skuId,r=t.rid,s=t.curIdx||0,u=t.checkedChanged,c=this.data.checked,d=this.data.entries;u&&d.forEach(function(t){t.loading=!1,t.hasMore=!0,t.hasFoldMore=!0,t.list=[],t.curPage=0});var h=Object.assign({},d[s]),l=r||h.rid;h.loading||!h.hasMore&&!h.hasFoldMore||h.hasMore&&(h.loading=!0,h.hasError=!1,this.setData({entries:d}),(0,n.getCommentList)(h.type,h.curPage,o,l,c,this.data.property.bbtf).then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.productCommentSummary,n=t.hotCommentTagStatistics.map(function(t){return Object.assign({},i,{count:t.count,countStr:t.count,name:t.name,rid:t.rid})}),m=e._updateCount(o,d),g=m.entries.slice(0,7).concat(n);if(r){var p=g.findIndex(function(t){return t.rid==r});h=Object.assign({},g[p])}var f=t.comments.map(function(t){return e._processReviewItem(t)});r||(h.count=g[s].count,h.countStr=g[s].countStr),h.list=u?f:h.list.concat(f),h.hasMore=t.maxPage?h.curPage+1<t.maxPage:10===f.length,h.loading=!1;var v=s;r?g[v=g.findIndex(function(t){return t.rid==r})]=h:g[s]=h,h.hasMore||l||e._getFoldComment(h,v),e.setData({isInit:!1,curIdx:v,entries:g,defaultNum:m.defaultNum,goodRate:m.goodRate,totalStr:o.CommentCountStr}),(0,a.nextTick)(function(){e._setShowAll(c)})}).catch(function(t){if(h.hasMore=!t,h.loading=!1,h.curPage++,h.hasMore||e._getFoldComment(h,s),!h.list.length)return d[s].hasError=!0,d[s].loading=!1,void e.setData({entries:d});d[s]=h,e.setData({entries:d})}))},_setShowAll:function(t){var e=this;this.data.showAllTabs&&!t||(this.setData({toggleTabs:!1}),this.$setTimeout(function(){var t=e.createSelectorQuery();t&&t.select("#tabs").boundingClientRect(function(t){t&&t.height>130?e.setData({showAllTabs:!0,toggleTabs:!0}):e.setData({showAllTabs:!1,toggleTabs:!1})}).exec()},10))},refresh:function(){this._getData({curIdx:this.data.curIdx})},onSwitchTab:function(t){var e=t.currentTarget.dataset,o=e.index,n=e.rid,i=void 0===n?"":n,s=this.data.entries[o]||{};switch(o){case 0:a.reporter.reportClick(r.REVIEW_TAB_ALL);break;case 1:a.reporter.reportClick(r.REVIEW_TAB_NEW);break;case 2:a.reporter.reportClick(r.REVIEW_TAB_GOOD);break;case 3:a.reporter.reportClick(r.REVIEW_TAB_MIDDLE);break;case 4:a.reporter.reportClick(r.REVIEW_TAB_BAD);break;case 5:a.reporter.reportClick(r.REVIEW_TAB_VEDIO);break;case 6:a.reporter.reportClick(r.REVIEW_TAB_EXP);break;default:a.reporter.reportClick(r.REVIEW_TAB_TAG)}o!=this.data.curIdx&&(this.setData({curIdx:o,rid:i}),(0,a.getProp)(s,"list.length")||this._getData({curIdx:o}))},onFoldHideComment:function(t){a.reporter.reportClick(r.DETAIL_FOLD_COMMENT);var e=t.currentTarget.dataset.index,o=this.data.entries;o[e].foldStatus=!o[e].foldStatus,this.setData({entries:o})},onHandleShowTabs:function(){this.setData({toggleTabs:!this.data.toggleTabs})},onHandleCheck:function(){var t=this;this.setData({checked:!this.data.checked,curIdx:0,rid:""}),(0,a.nextTick)(function(){var e=t.data.curIdx;t._getData({curIdx:e,checkedChanged:!0})})},onHandleBack:function(){this.setData({showVideo:!1,videoUrl:""})},onPreviewVideo:function(t){var e=t.detail.url,o=getApp();this.setData({statusBarHeight:o.systemInfo.statusBarHeight,videoHeight:o.systemInfo.windowHeight-o.systemInfo.statusBarHeight-55,showVideo:!0,videoUrl:e})},onShowVideoToast:function(){var t=this;this.setData({videoToastShow:!0}),this.$clearTimeout(this._videoTimeoutId),this._videoTimeoutId=this.$setTimeout(function(){t.setData({videoToastShow:!1})},2e3)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/comment-page/comment-page.js'});require("pages/item/components/comment-page/comment-page.js");$gwx25_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_7 || [];
function gz$gwx25_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'mod_alert_info mod_alert fixed show '],[[2,'?:'],[[6],[[7],[3,'dialog']],[3,'useNewStyle']],[1,'new_style'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'dialog']],[3,'title']],[1,'has_title'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'dialog']],[3,'hideIcon']]],[1,'has_icon'],[1,'']]])
Z([[6],[[7],[3,'dialog']],[3,'title']])
Z([[2,'!'],[[6],[[7],[3,'dialog']],[3,'hideIcon']]])
Z([[2,'!'],[[6],[[7],[3,'dialog']],[3,'hideClose']]])
Z([3,'inner'])
Z([[6],[[7],[3,'dialog']],[3,'titleMsg']])
Z([[6],[[7],[3,'dialog']],[3,'msg']])
Z([[6],[[7],[3,'dialog']],[3,'mediumMsg']])
Z([[6],[[7],[3,'dialog']],[3,'mediumMsgs']])
Z([[6],[[7],[3,'dialog']],[3,'smallMsg']])
Z([[6],[[7],[3,'dialog']],[3,'selfMsg']])
Z([[2,'&&'],[[6],[[7],[3,'dialog']],[3,'btns']],[[6],[[6],[[7],[3,'dialog']],[3,'btns']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_7=true;
var x=['./pages/item/components/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_7_1()
var tEI=_v()
_(r,tEI)
if(_oz(z,0,e,s,gg)){tEI.wxVkey=1
var eFI=_n('view')
_rz(z,eFI,'class',1,e,s,gg)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,2,e,s,gg)){bGI.wxVkey=1
}
var oHI=_v()
_(eFI,oHI)
if(_oz(z,3,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(eFI,xII)
if(_oz(z,4,e,s,gg)){xII.wxVkey=1
}
var fKI=_n('view')
_rz(z,fKI,'class',5,e,s,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,6,e,s,gg)){cLI.wxVkey=1
}
var hMI=_v()
_(fKI,hMI)
if(_oz(z,7,e,s,gg)){hMI.wxVkey=1
}
var oNI=_v()
_(fKI,oNI)
if(_oz(z,8,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(fKI,cOI)
if(_oz(z,9,e,s,gg)){cOI.wxVkey=1
}
var oPI=_v()
_(fKI,oPI)
if(_oz(z,10,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(fKI,lQI)
if(_oz(z,11,e,s,gg)){lQI.wxVkey=1
}
cLI.wxXCkey=1
hMI.wxXCkey=1
oNI.wxXCkey=1
cOI.wxXCkey=1
oPI.wxXCkey=1
lQI.wxXCkey=1
_(eFI,fKI)
var oJI=_v()
_(eFI,oJI)
if(_oz(z,12,e,s,gg)){oJI.wxVkey=1
}
bGI.wxXCkey=1
oHI.wxXCkey=1
xII.wxXCkey=1
oJI.wxXCkey=1
_(tEI,eFI)
}
tEI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/dialog/dialog.wxml'] = [$gwx25_XC_7, './pages/item/components/dialog/dialog.wxml'];else __wxAppCode__['pages/item/components/dialog/dialog.wxml'] = $gwx25_XC_7( './pages/item/components/dialog/dialog.wxml' );
	;__wxRoute = "pages/item/components/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/dialog/dialog.js";define("pages/item/components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({properties:{skinStyle:String,dialogOpt:{type:Object,default:function(){return{show:!1,title:"",type:"",specMsgArr:[],useNewStyle:!1,hideIcon:!1,hideClose:!1,selfIconCls:"",titleMsg:"",msg:"",mediumMsg:"",mediumMsgs:"",smallMsg:"",selfMsg:"",confirmBtnShareType:"",confirmBtnTxt:"",cancelBtnTxt:"",onConfirm:function(){},onCancel:function(){},isJxScene:!1,selfBtns:[]}}},onConfirm:{type:Function,default:function(){return function(){}}}},behaviors:[],data:{dialog:{},show:!1},observers:{dialogOpt:function(){this.data.dialogOpt&&(this._setDialog(this.data.dialogOpt),this.setData({show:this.data.dialogOpt.show}))}},methods:{_setDialog:function(t){var n=this,e=[];t.cancelBtnTxt&&e.push({btnTxt:t.cancelBtnTxt,btnCls:t.btnCls||"btn_2",clickEvn:function(){n.onClose(),n.triggerEvent("cancel")}}),t.confirmBtnTxt&&e.push({shareType:t.confirmBtnShareType,btnTxt:t.confirmBtnTxt,btnCls:t.btnCls||(this.data.skinStyle?"btn_1":"btn_1 jdxcx"),clickEvn:function(){n.onClose(),n.triggerEvent("confirm")}}),this.setData({dialog:{useNewStyle:t.useNewStyle,hideIcon:t.hideIcon,hideClose:t.hideClose,title:t.title,selfIconCls:t.selfIconCls,msg:t.msg,titleMsg:t.titleMsg,mediumMsg:t.mediumMsg,mediumMsgs:t.mediumMsgs,smallMsg:t.smallMsg,selfMsg:t.selfMsg,type:t.type,specMsgArr:t.specMsgArr,onCancel:t.onCancel,onConfirm:t.onConfirm,btns:e}})},onBtnClick:function(t){var n=(t.xcxEvent||t).currentTarget.dataset.btnIndex;if(null!=n&&n>-1){var e=this.data.dialog.btns[n];e&&e.clickEvn&&(this.data.show&&e.closeAfterClick&&this.close(),"function"==typeof e.clickEvn?e.clickEvn():this.triggerEvent(e.clickEvn+""))}},onClose:function(){this.setData({show:!1}),this.triggerEvent("childhide")}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/dialog/dialog.js'});require("pages/item/components/dialog/dialog.js");$gwx25_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_8 || [];
function gz$gwx25_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'couponlist'])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([3,'index'])
Z([[7],[3,'list']])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'batchId']])
Z([a,[3,'coupon__item '],[[12],[[7],[3,'getCouponType']],[[5],[[9],[[8],'item',[[7],[3,'item']]],[[8],'type',[1,1]]]]],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeLabel']],[1,'超级补贴']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'233-100-1']]],[1,'super_plus'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'plusTitleIcon']])
Z([a,[3,'coupon__item-wrap '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'item']],[3,'applicability']],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeLabel']],[1,'超级补贴']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'233-100-1']]]],[1,''],[1,'coupon__item-wrap--geted']]])
Z([a,[3,'coupon__item-pri '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'couponTypeLabel']],[1,'超级补贴']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'233-100-1']]],[1,'coupon__item-super_plus'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'jSubsidy']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'couponStyle']],[1,3]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'discountValue']],[3,'info']],[3,'length']],[1,1]])
Z([[6],[[6],[[7],[3,'item']],[3,'discountValue']],[3,'high']])
Z([[6],[[7],[3,'item']],[3,'descDiscount2']])
Z(z[13])
Z([[2,'&&'],[[2,'!='],[[12],[[7],[3,'getCouponType']],[[5],[[9],[[8],'item',[[7],[3,'item']]],[[8],'type',[1,1]]]]],[1,'bg_jing']],[[2,'!='],[[6],[[7],[3,'item']],[3,'couponDesc']],[1,'']]])
Z([[2,'&&'],[[12],[[7],[3,'split']],[[5],[[6],[[7],[3,'item']],[3,'discountYuan']]]],[[6],[[12],[[7],[3,'split']],[[5],[[6],[[7],[3,'item']],[3,'discountYuan']]]],[1,1]]])
Z(z[13])
Z([3,'coupon__item-info'])
Z([3,'coupon__item-info-head'])
Z([[6],[[7],[3,'item']],[3,'couponTypeLabel']])
Z([[6],[[7],[3,'item']],[3,'isFans']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ext']],[[6],[[6],[[7],[3,'item']],[3,'ext']],[3,'middleInfo']]])
Z([3,'coupon__item-info-date'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'remainTime']],[1,0]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'countDown']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'countDown']],[1,'倒计时结束']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'ext']],[[6],[[6],[[7],[3,'item']],[3,'ext']],[3,'bottomPic']]],[[6],[[6],[[7],[3,'item']],[3,'ext']],[3,'bottomTxt']]])
Z([[6],[[6],[[7],[3,'item']],[3,'icons']],[3,'length']])
Z([[6],[[7],[3,'item']],[3,'showTip']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ext']],[[6],[[6],[[7],[3,'item']],[3,'ext']],[3,'buttomInfo']]])
Z([3,'promotelist'])
Z(z[1])
Z(z[3])
Z(z[2])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'90']])
Z([a,[3,'official_discount '],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]],[1,''],[1,'no_margin']]])
Z([[6],[[6],[[7],[3,'item']],[3,'ext']],[3,'promoTagText']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'now']],[[6],[[7],[3,'item']],[3,'startTime']]],[[6],[[7],[3,'item']],[3,'endTime']]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'10']],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'80']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'81']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'82']]])
Z([3,'idx'])
Z([3,'sub'])
Z([[6],[[7],[3,'item']],[3,'subTips']])
Z([3,'sku'])
Z([3,'onJump'])
Z([3,'content-line'])
Z([[6],[[7],[3,'item']],[3,'promoId']])
Z([[6],[[7],[3,'item']],[3,'promoTags']])
Z([[6],[[7],[3,'item']],[3,'promoType']])
Z([[6],[[7],[3,'sub']],[3,'link']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'sub']],[3,'infos']],[[2,'>'],[[6],[[6],[[7],[3,'sub']],[3,'infos']],[3,'length']],[1,1]]],[[2,'||'],[[2,'<'],[[7],[3,'idx']],[1,5]],[[2,'==='],[[6],[[7],[3,'giftFold']],[[6],[[7],[3,'item']],[3,'type']]],[1,'open']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'subTitle']],[1,'换购']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'subTitle']],[1,'优惠套装']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'toUrl']],[[6],[[7],[3,'item']],[3,'actUrl']]])
Z([[6],[[7],[3,'item']],[3,'acrossStoreFullReducePromotion']])
Z([3,'onGotoAd'])
Z([3,'promote__item'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'ext']],[3,'orderFree']],[1,'CLICK_MANMIAN_PROMOTE_JUMP'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z(z[46])
Z(z[47])
Z(z[48])
Z(z[6][2])
Z(z[53])
Z([[6],[[7],[3,'arrowObj']],[[6],[[7],[3,'item']],[3,'promoId']]])
Z([3,'noscroll'])
Z([3,'preferential-layer popup_layer radius'])
Z([3,'common_padding_left common_padding_right'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'tipPromotion']],[[6],[[6],[[7],[3,'data']],[3,'tipPromotion']],[3,'title']]],[[6],[[6],[[7],[3,'data']],[3,'tipPromotion']],[3,'subTitle']]])
Z([[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'afterDiscount']],[3,'canGetCoupons']],[3,'length']],[[6],[[6],[[7],[3,'afterDiscount']],[3,'canUseCoupons']],[3,'length']]],[[6],[[6],[[7],[3,'afterDiscount']],[3,'canUsePromotes']],[3,'length']]])
Z([3,'preferential-layer__panel bottom-gray'])
Z([[6],[[7],[3,'data']],[3,'guidePrice']])
Z([3,'preferential-layer__panel-content'])
Z([[9],[[9],[[9],[[8],'list',[[6],[[7],[3,'afterDiscount']],[3,'canUsePromotes']]],[[8],'timeObj',[[7],[3,'timeObj']]]],[[8],'arrowObj',[[7],[3,'arrowObj']]]],[[8],'isAfterDiscount',[1,true]]])
Z(z[31])
Z([[9],[[9],[[8],'list',[[6],[[7],[3,'afterDiscount']],[3,'canGetCoupons']]],[[8],'isguide',[1,'1']]],[[8],'jxNewerCouponTag',[[7],[3,'jxNewerCouponTag']]]])
Z([1,'couponlist'])
Z([[9],[[9],[[8],'list',[[6],[[7],[3,'afterDiscount']],[3,'canUseCoupons']]],[[8],'isguide',[1,'1']]],[[8],'jxNewerCouponTag',[[7],[3,'jxNewerCouponTag']]]])
Z(z[76])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'parallelPromotion']],[[6],[[6],[[7],[3,'data']],[3,'parallelPromotion']],[3,'tips']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'promotes']],[3,'length']],[1,0]])
Z([3,'preferential-layer__panel'])
Z([[6],[[7],[3,'data']],[3,'promoteTitle']])
Z(z[72])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'promoteInfo']],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'promoteInfo']],[3,'length']],[1,0]]])
Z([[9],[[9],[[9],[[9],[[9],[[8],'list',[[6],[[7],[3,'data']],[3,'promotes']]],[[8],'shopFavStatus',[[7],[3,'shopFavStatus']]]],[[8],'timeObj',[[7],[3,'timeObj']]]],[[8],'arrowObj',[[7],[3,'arrowObj']]]],[[8],'giftFold',[[7],[3,'giftFold']]]],[[8],'jxNewerCouponTag',[[7],[3,'jxNewerCouponTag']]]])
Z(z[31])
Z([[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'coupons']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'couponPackages']],[3,'length']],[1,0]]])
Z(z[81])
Z([[6],[[7],[3,'data']],[3,'couponTitle']])
Z(z[72])
Z([[2,'>'],[[6],[[7],[3,'couponPackages']],[3,'length']],[1,0]])
Z([3,'couponPackage'])
Z([[7],[3,'couponPackages']])
Z([a,[3,'couponPackage_'],[[7],[3,'index']]])
Z([3,'couponIndex'])
Z([3,'coupon'])
Z([[6],[[7],[3,'couponPackage']],[3,'coupons']])
Z([a,[3,'coupon_'],[[7],[3,'couponIndex']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'coupon']],[3,'ext']],[3,'type']],[1,'2']])
Z([[2,'!=='],[[7],[3,'couponIndex']],[[2,'-'],[[6],[[6],[[7],[3,'couponPackage']],[3,'coupons']],[3,'length']],[1,1]]])
Z([[9],[[8],'list',[[6],[[7],[3,'data']],[3,'coupons']]],[[8],'timeObj',[[7],[3,'timeObj']]]])
Z(z[76])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_8=true;
var x=['./pages/item/components/discount-layer/discount-layer.wxml'];d_[x[0]]={}
d_[x[0]]["couponlist"]=function(e,s,r,gg){
var z=gz$gwx25_XC_8_1()
var b=x[0]+':couponlist'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/discount-layer/discount-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,5,cF,fE,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',6,cF,fE,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,7,cF,fE,gg)){lK.wxVkey=1
}
var eN=_n('view')
_rz(z,eN,'class',8,cF,fE,gg)
var bO=_n('view')
_rz(z,bO,'class',9,cF,fE,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,10,cF,fE,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,11,cF,fE,gg)){xQ.wxVkey=1
var oR=_v()
_(xQ,oR)
if(_oz(z,12,cF,fE,gg)){oR.wxVkey=1
var fS=_v()
_(oR,fS)
if(_oz(z,13,cF,fE,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
}
else{oR.wxVkey=2
var cT=_v()
_(oR,cT)
if(_oz(z,14,cF,fE,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,15,cF,fE,gg)){hU.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
}
oR.wxXCkey=1
}
else if(_oz(z,16,cF,fE,gg)){xQ.wxVkey=2
var oV=_v()
_(xQ,oV)
if(_oz(z,17,cF,fE,gg)){oV.wxVkey=1
}
var cW=_v()
_(xQ,cW)
if(_oz(z,18,cF,fE,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
}
else{xQ.wxVkey=3
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(eN,bO)
var oX=_n('view')
_rz(z,oX,'class',19,cF,fE,gg)
var e2=_n('view')
_rz(z,e2,'class',20,cF,fE,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,21,cF,fE,gg)){b3.wxVkey=1
}
else{b3.wxVkey=2
var o4=_v()
_(b3,o4)
if(_oz(z,22,cF,fE,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
}
b3.wxXCkey=1
_(oX,e2)
var lY=_v()
_(oX,lY)
if(_oz(z,23,cF,fE,gg)){lY.wxVkey=1
}
var x5=_n('view')
_rz(z,x5,'class',24,cF,fE,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,25,cF,fE,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
if(_oz(z,26,cF,fE,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
}
else{o6.wxVkey=2
}
o6.wxXCkey=1
_(oX,x5)
var aZ=_v()
_(oX,aZ)
if(_oz(z,27,cF,fE,gg)){aZ.wxVkey=1
}
var t1=_v()
_(oX,t1)
if(_oz(z,28,cF,fE,gg)){t1.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
t1.wxXCkey=1
_(eN,oX)
_(oJ,eN)
var aL=_v()
_(oJ,aL)
if(_oz(z,29,cF,fE,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,30,cF,fE,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,oJ)
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,3,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["promotelist"]=function(e,s,r,gg){
var z=gz$gwx25_XC_8_1()
var b=x[0]+':promotelist'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/discount-layer/discount-layer.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,32,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,35,cF,fE,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',36,cF,fE,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,37,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,38,cF,fE,gg)){aL.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(cI,oJ)
}
else if(_oz(z,39,cF,fE,gg)){cI.wxVkey=2
var tM=_v()
_(cI,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'view',['bindtap',44,'class',1,'data-promo-id',2,'data-promo-tags',3,'data-promotion-type',4,'data-url',5],[],oP,bO,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,50,oP,bO,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,42,eN,cF,fE,gg,tM,'sub','idx','sku')
}
else if(_oz(z,51,cF,fE,gg)){cI.wxVkey=3
}
else if(_oz(z,52,cF,fE,gg)){cI.wxVkey=4
}
else if(_oz(z,53,cF,fE,gg)){cI.wxVkey=5
var hU=_v()
_(cI,hU)
if(_oz(z,54,cF,fE,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bindtap',55,'class',1,'data-clickrdname',2,'data-id',3,'data-promo-id',4,'data-promo-tags',5,'data-promotion-type',6,'data-type',7,'data-url',8],[],cF,fE,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,64,cF,fE,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(hU,oV)
}
else{hU.wxVkey=2
}
hU.wxXCkey=1
}
else{cI.wxVkey=6
}
cI.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,33,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_8_1()
var tSI=_mz(z,'view',['catchtouchmove',65,'class',1],[],e,s,gg)
var eTI=_n('view')
_rz(z,eTI,'class',67,e,s,gg)
var bUI=_v()
_(eTI,bUI)
if(_oz(z,68,e,s,gg)){bUI.wxVkey=1
}
var oVI=_v()
_(eTI,oVI)
if(_oz(z,69,e,s,gg)){oVI.wxVkey=1
var cZI=_n('view')
_rz(z,cZI,'class',70,e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,71,e,s,gg)){h1I.wxVkey=1
}
var o2I=_n('view')
_rz(z,o2I,'class',72,e,s,gg)
var c3I=_v()
_(o2I,c3I)
var o4I=_oz(z,74,e,s,gg)
var l5I=_gd(x[0],o4I,e_,d_)
if(l5I){
var a6I=_1z(z,73,e,s,gg) || {}
var cur_globalf=gg.f
c3I.wxXCkey=3
l5I(a6I,a6I,c3I,gg)
gg.f=cur_globalf
}
else _w(o4I,x[0],309,38)
var t7I=_v()
_(o2I,t7I)
var e8I=_oz(z,76,e,s,gg)
var b9I=_gd(x[0],e8I,e_,d_)
if(b9I){
var o0I=_1z(z,75,e,s,gg) || {}
var cur_globalf=gg.f
t7I.wxXCkey=3
b9I(o0I,o0I,t7I,gg)
gg.f=cur_globalf
}
else _w(e8I,x[0],310,38)
var xAJ=_v()
_(o2I,xAJ)
var oBJ=_oz(z,78,e,s,gg)
var fCJ=_gd(x[0],oBJ,e_,d_)
if(fCJ){
var cDJ=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
xAJ.wxXCkey=3
fCJ(cDJ,cDJ,xAJ,gg)
gg.f=cur_globalf
}
else _w(oBJ,x[0],311,38)
_(cZI,o2I)
h1I.wxXCkey=1
_(oVI,cZI)
}
var xWI=_v()
_(eTI,xWI)
if(_oz(z,79,e,s,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(eTI,oXI)
if(_oz(z,80,e,s,gg)){oXI.wxVkey=1
var hEJ=_n('view')
_rz(z,hEJ,'class',81,e,s,gg)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,82,e,s,gg)){oFJ.wxVkey=1
}
var cGJ=_n('view')
_rz(z,cGJ,'class',83,e,s,gg)
var oHJ=_v()
_(cGJ,oHJ)
if(_oz(z,84,e,s,gg)){oHJ.wxVkey=1
}
var lIJ=_v()
_(cGJ,lIJ)
var aJJ=_oz(z,86,e,s,gg)
var tKJ=_gd(x[0],aJJ,e_,d_)
if(tKJ){
var eLJ=_1z(z,85,e,s,gg) || {}
var cur_globalf=gg.f
lIJ.wxXCkey=3
tKJ(eLJ,eLJ,lIJ,gg)
gg.f=cur_globalf
}
else _w(aJJ,x[0],337,38)
oHJ.wxXCkey=1
_(hEJ,cGJ)
oFJ.wxXCkey=1
_(oXI,hEJ)
}
var fYI=_v()
_(eTI,fYI)
if(_oz(z,87,e,s,gg)){fYI.wxVkey=1
var bMJ=_n('view')
_rz(z,bMJ,'class',88,e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,89,e,s,gg)){oNJ.wxVkey=1
}
var xOJ=_n('view')
_rz(z,xOJ,'class',90,e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,91,e,s,gg)){oPJ.wxVkey=1
var fQJ=_v()
_(oPJ,fQJ)
var cRJ=function(oTJ,hSJ,cUJ,gg){
var lWJ=_v()
_(cUJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_v()
_(b1J,x3J)
if(_oz(z,99,eZJ,tYJ,gg)){x3J.wxVkey=1
}
var o4J=_v()
_(b1J,o4J)
if(_oz(z,100,eZJ,tYJ,gg)){o4J.wxVkey=1
}
x3J.wxXCkey=1
o4J.wxXCkey=1
return b1J
}
lWJ.wxXCkey=2
_2z(z,97,aXJ,oTJ,hSJ,gg,lWJ,'coupon','couponIndex','coupon_{{couponIndex}}')
return cUJ
}
fQJ.wxXCkey=2
_2z(z,93,cRJ,e,s,gg,fQJ,'couponPackage','index','couponPackage_{{index}}')
}
var f5J=_v()
_(xOJ,f5J)
var c6J=_oz(z,102,e,s,gg)
var h7J=_gd(x[0],c6J,e_,d_)
if(h7J){
var o8J=_1z(z,101,e,s,gg) || {}
var cur_globalf=gg.f
f5J.wxXCkey=3
h7J(o8J,o8J,f5J,gg)
gg.f=cur_globalf
}
else _w(c6J,x[0],379,38)
oPJ.wxXCkey=1
_(bMJ,xOJ)
oNJ.wxXCkey=1
_(fYI,bMJ)
}
bUI.wxXCkey=1
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
_(tSI,eTI)
_(r,tSI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/discount-layer/discount-layer.wxml'] = [$gwx25_XC_8, './pages/item/components/discount-layer/discount-layer.wxml'];else __wxAppCode__['pages/item/components/discount-layer/discount-layer.wxml'] = $gwx25_XC_8( './pages/item/components/discount-layer/discount-layer.wxml' );
	;__wxRoute = "pages/item/components/discount-layer/discount-layer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/discount-layer/discount-layer.js";define("pages/item/components/discount-layer/discount-layer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}function o(t,e,o){return e in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}var r=require("../../../../bases/component.js"),i=e(require("../../../../common/fe_helper.js")),n=require("../../../../common/utils"),a=t(require("../../common/js/behaviors/popup.js")),s=require("../../common/js/util/util.js"),c=require("../../common/js/handler/action.js"),u=e(require("../../common/constants/ptag-constants")),p=t(require("../../../../common/wxcontext.js")),l=require("../../common/js/model/base-model.js"),m=e(require("../../../../common/toast/toast.js")),d=e(require("../../common/constants/icon-text.js")),h=e(require("../../common/constants/stream-constants.js")),g={},C={},f={};new r.JDComponent({properties:{isPingou:Boolean,isPingouShop:Boolean,shopFavStatus:String,data:Object,afterDiscount:Object,skuInfo:Object,wareImage:Array,priceInfo:Object,jxPingou:Object,curSelectedText:String,launchAppParameter:String,couponPackages:Array},behaviors:[a.default],data:{isPingouXcx:s.ENV.isPingouXcx,jxNewerCouponTag:"https://img12.360buyimg.com/img/s140x28_jfs/t1/114725/33/5437/5096/5eb383d6Eb803bbc9/8bd17800422c3517.png",giftFold:{},plusGiftQueryStr:{},timeObj:{},arrowObj:{}},observers:{data:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(t.promotes&&t.promotes.length>0)for(var e in t.promotes)if(t.promotes[e].acrossStoreFullReducePromotion||"90"===t.promotes[e].type){g[t.promotes[e].promoId]&&this.$clearTimeout(g[t.promotes[e].promoId]);var o=t.promotes[e].now-parseInt((new Date).getTime()/1e3);if(console.log("1活动开始时间:"+this.formatDate(t.promotes[e].startTime),"活动系统时间:"+this.formatDate(t.promotes[e].now),"活动结束时间:"+this.formatDate(t.promotes[e].endTime)),"90"===t.promotes[e].type&&0===t.promotes[e].startTime&&0===t.promotes[e].endTime&&0===t.promotes[e].now)continue;this.initTimer(t.promotes[e].startTime,o,t.promotes[e].endTime,t.promotes[e].type,t.promotes[e].promoId)}if(t.coupons&&t.coupons.length>0)for(var r in t.coupons){var n=t.coupons[r].batchId;if(C[n]&&this.$clearTimeout(C[n]),t.coupons[r].remainTime>0){var a=parseInt(i.getServerTime()/1e3)+parseInt(t.coupons[r].remainTime/1e3);this.initCouponsTimer(a,n,t.coupons)}}},afterDiscount:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(t.canUsePromotes&&t.canUsePromotes.length>0)for(var e in t.canUsePromotes)if(t.canUsePromotes[e].acrossStoreFullReducePromotion||"90"===t.canUsePromotes[e].type){g[t.canUsePromotes[e].promoId]&&this.$clearTimeout(g[t.canUsePromotes[e].promoId]);var o=t.canUsePromotes[e].now-parseInt((new Date).getTime()/1e3);if(console.log("2活动开始时间:"+this.formatDate(t.canUsePromotes[e].startTime),"活动系统时间:"+this.formatDate(t.canUsePromotes[e].now),"活动结束时间:"+this.formatDate(t.canUsePromotes[e].endTime)),"90"===t.canUsePromotes[e].type&&0===t.canUsePromotes[e].startTime&&0===t.canUsePromotes[e].endTime&&0===t.canUsePromotes[e].now)continue;this.initTimer(t.canUsePromotes[e].startTime,o,t.canUsePromotes[e].endTime,t.canUsePromotes[e].type,t.canUsePromotes[e].promoId)}if(t.canUseCoupons&&t.canUseCoupons.length>0)for(var r in t.canUseCoupons){var n=t.canUseCoupons[r].batchId;if(f[n]&&this.$clearTimeout(f[n]),t.canUseCoupons[r].remainTime>0){var a=parseInt(i.getServerTime()/1e3)+parseInt(t.canUseCoupons[r].remainTime/1e3);this.initCanUseCouponsTimer(a,n,t.canUseCoupons)}}},popupLayerObj:function(t){t&&t.show&&this._couponReport()}},attached:function(){this.page=getCurrentPages().pop()},ready:function(){this.onDrawCoupon=(0,n.throttle)(this.onDrawCoupon,500),this.onJump=(0,n.throttle)(this.onJump,800),this.onGotoSuitList=(0,n.throttle)(this.onGotoSuitList,800),this.onGotoAd=(0,n.throttle)(this.onGotoAd,800),this.onGiftBtnClick=(0,n.throttle)(this.onGiftBtnClick,800),this.onTapFold=(0,n.throttle)(this.onTapFold,500)},methods:{goToDetail:function(t){var e=t.currentTarget.dataset.url;e&&(s.ZwReport.click({pageId:h.PAGEID,eid:h.CLICK_THREE_ORDER,eparam:{mainskuid:this.data.skuInfo.skuId.toString()}}),(0,s.gotoUrl)(this,{url:e}))},showTipDesc:function(t){var e=(Object.keys(t.currentTarget.dataset).length?t.currentTarget.dataset:t.detail.currentTarget.dataset).index;this.setData(o({},"data.coupons["+e+"].showTip",!this.data.data.coupons[e].showTip))},initCanUseCouponsTimer:function(t,e,r){var n=this,a=parseInt(i.getServerTime()/1e3),c=t-a,u=-1;for(var p in r)if(r[p].batchId==e){u=p;break}if(c<=0)return this.setData(o({},"afterDiscount.canUseCoupons["+u+"].countDown","倒计时结束")),void this.$clearTimeout(f[e]);this.setData(o({},"afterDiscount.canUseCoupons["+u+"].countDown",(0,s.getTimeDetail)(c))),f[e]=this.$setTimeout(function(){n.initCanUseCouponsTimer(t,e,r)},1e3,this.page)},initCouponsTimer:function(t,e,r){var n=this,a=parseInt(i.getServerTime()/1e3),c=t-a,u=-1;for(var p in r)if(r[p].batchId==e){u=p;break}if(c<=0)return this.setData(o({},"data.coupons["+u+"].countDown","倒计时结束")),void this.$clearTimeout(C[e]);this.setData(o({},"data.coupons["+u+"].countDown",(0,s.getTimeDetail)(c))),C[e]=this.$setTimeout(function(){n.initCouponsTimer(t,e,r)},1e3,this.page)},initTimer:function(t,e,r,i,n){var a=this,c=e+parseInt((new Date).getTime()/1e3),u=r-++c;if(t-c>0?this.setData(o({},"arrowObj."+n,!1)):c-r>0?this.setData(o({},"arrowObj."+n,!1)):this.setData(o({},"arrowObj."+n,!0)),u<-1||0==u&&"90"===i)return this.$clearTimeout(g[n]),void("90"===i&&this.triggerEvent("countDownOver"));this.setData(o({},"timeObj."+n,"90"===i?(0,s.getTimeDetail)(u):this.getTimeDetail(t,c,r))),g[n]=this.$setTimeout(function(){a.initTimer(t,e,r,i,n)},1e3,this.page)},getTimeDetail:function(t,e,o){if(t-e>0){if(t-e<86400){var r=t-e,i=r-3600*Math.floor(r/86400)*24*1,n=("0"+Math.floor(i/3600)).slice(-2),a=i-3600*n*1,s=("0"+Math.floor(a/60)).slice(-2),c=a-60*s*1;return"  |  距开始还剩"+n+":"+s+":"+("0"+Math.floor(c/1)).slice(-2)}var u=1e3*t;return"  |  "+(new Date(u).getMonth()+1)+"月"+new Date(u).getDate()+"日"+("0"+Math.floor(new Date(u).getHours())).slice(-2)+":"+("0"+Math.floor(new Date(u).getMinutes())).slice(-2)+"即将开抢"}if(e-o>0)return"";var p=o-e,l=Math.floor(p/86400),m=p-3600*l*24*1,d=("0"+Math.floor(m/3600)).slice(-2),h=m-3600*d*1,g=("0"+Math.floor(h/60)).slice(-2),C=h-60*g*1;return" |  距结束还剩"+l+"天"+d+":"+g+":"+("0"+Math.floor(C/1)).slice(-2)},formatDate:function(t){var e=new Date(1e3*t),o=""+(e.getMonth()+1),r=""+e.getDate(),i=e.getFullYear(),n=e.getHours(),a=e.getMinutes(),s=e.getSeconds();return o=parseInt(o)<10?"0"+o:o,r=parseInt(r)<10?"0"+r:r,n=parseInt(n)<10?"0"+n:n,a=parseInt(a)<10?"0"+a:a,s=parseInt(s)<10?"0"+s:s,i+"年"+o+"月"+r+"日 "+n+":"+a+":"+s},_couponReport:function(){var t=this.data,e=t.data,o=void 0===e?{}:e,r=t.afterDiscount,i=void 0===r?{}:r,n=o.coupons,a=void 0===n?[]:n,c=i.canGetCoupons,p=void 0===c?[]:c,l=i.canUseCoupons,m=void 0===l?[]:l,d=[].concat(p,m,a);d.length&&(d.forEach(function(t){28==t.couponStyle&&s.reporter.reportExposure(u.EXP_COUPON_FLOAT_MM),t.jSubsidy&&s.reporter.reportExposure(u.EXP_COUPON_FLOAT_MMJT)}),d.some(function(t){return t.applicability})&&this.data.isPingou&&s.reporter.reportExposure(u.EXP_LAYER_COUPON_CANGET_PG),d.some(function(t){return!t.applicability})&&this.data.isPingou&&s.reporter.reportExposure(u.EXP_LAYER_COUPON_CANUSE_PG),d.some(function(t){return t.ext&&"107"==t.ext.userLabel&&t.ext.btnTxt})&&s.reporter.reportExposure(u.EXP_BRAND_VIP_COUPON_NOT_OPEN),d.some(function(t){return t.ext&&"107"==t.ext.userLabel&&!t.ext.btnTxt})&&s.reporter.reportExposure(u.EXP_BRAND_VIP_COUPON_OPEN),d.some(function(t){return"butie"==t.from})&&s.reporter.reportExposure(u.EXP_DISCOUNT_LAYER_BYBT_COUPON),this.data.couponPackages&&this.data.couponPackages.length&&s.ZwReport.exposure({pageId:h.PAGEID,eid:h.EXP_THREE_ORDER,eparam:{mainskuid:this.data.skuInfo.skuId.toString()}}))},onDrawCoupon:function(t){var e=this,o=t.currentTarget.dataset,r=o.applicability,i=o.kind,n=void 0===i?0:i,a=o.batchId,c=o.url,p=o.isJxNewer,h=o.isjxcard,g=o.vipCard,C=o.isBrandVip,f=o.brandOpen,_=o.forbid,P=o.from,I=this.data.skuInfo,T=I.venderId,O=I.skuId,D=this.data,U=D.jxPingou,k=D.priceInfo;if(f)return(0,l.shopMemberCard)(T).then(function(t){t&&0==t.errcode&&t.result&&t.result.oData&&t.result.oData.strOpenCardUrl?(0,s.gotoUrl)(e,{url:"https://wq.jd.com/pinbind/pintokenredirect?biz=weapp_item&url="+encodeURIComponent(t.result.oData.strOpenCardUrl)}):m.show({icon:"none",content:d.DEFAULT_ERROR_MSG})}).catch(function(){m.show({icon:"none",content:d.DEFAULT_ERROR_MSG})}),s.reporter.reportClick(u.CLICK_BRAND_VIP_COUPON_OPEN),!1;C&&s.reporter.reportClick(u.CLICK_BRAND_VIP_COUPON_DRAW);var E=this.data.isPingou;if(r)"butie"==P&&s.reporter.reportExposure(u.CLICK_DISCOUNT_LAYER_BYBT_COUPON),_||this.triggerEvent("onDrawCoupon",t),h&&s.reporter.reportClick(E?u.CLICK_JXVIP_OPEN:u.JDSKU_CLICK_JXVIP_OPEN);else if(p&&s.reporter.reportClick(u.CLICK_JXNEWER_COUPON_CANUSE),E&&s.reporter.reportClick(u.CLICK_LAYER_COUPON_CANUSE_PG),2==g&&s.reporter.reportClick(E?u.CLICK_JXVIP_GODCOUPON:u.JDSKU_CLICK_JXVIP_GODCOUPON),3==g&&s.reporter.reportClick(E?u.CLICK_JXVIP_NORMALCOUPON:u.JDSKU_CLICK_JXVIP_NORMALCOUPON),c){var v=c;/\/pages\/search\/subPackages\/coupon\/coupon/.test(v)&&(v+=(/\?/.test(v)?"&":"?")+"sku="+O+"&price="+(U&&U.pgPrice?U.pgPrice:k.jdPrice)),(0,s.gotoUrl)(this,{url:v})}else if(0==n){var b="/pages/catemarketing/index/index";s.ENV.isPingouXcx&&(b="/pages/pingou/cate/cate"),(0,s.gotoUrl)(this,{url:b})}else 1!=n&&3!=n||(0,s.gotoUrl)(this,{url:"/pages/search/subPackages/coupon/coupon",params:{batch:a,kind:n,sku:O,price:U&&U.pgPrice?U.pgPrice:k.jdPrice}});this.couponClick(t.currentTarget.dataset)},onClickReport:function(){var t=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:{}).currentTarget.dataset.clickrdname;t&&s.reporter.reportClick(u[t])},onJump:function(t){this.promotionClick(t.currentTarget.dataset),this.onClickReport(t);var e=t.currentTarget.dataset.url;e&&((0,s.gotoUrl)(this,{url:e}),this.onCloseLayer(),s.reporter.reportClick(u.DETAIL_PROMOTION_SEARCH))},onGotoSuitList:function(){var t=this,e=this.data,o=e.skuInfo,r=void 0===o?{}:o,i=e.wareImage,n=void 0===i?[]:i,a=e.priceInfo,p=void 0===a?{}:a,l=e.curSelectedText,m=void 0===l?"":l,d=r.skuId,h=r.category,g=r.skuName;this._suitReq||(this._suitReq=(0,c.initSuit)({skuId:d,jdCategory:h,focusImages:[n&&n[0]&&n[0].small],jdPrice:p&&p.price,curSelectedText:m,skuName:g})),this._suitReq.then(function(e){if(e){var o=getApp();o.tempSuitListData=e.promoteArray&&e.promoteArray[0]&&e.promoteArray[0].content,o.tempSuitPacksData=e.promotePacks,(0,s.gotoUrl)(t,{url:"/pages/item_v2/subPackages/pages/suit/suit"}),t.onCloseLayer(),s.reporter.reportClick(u.VIEW_SUIT)}})},onGotoAd:function(t){this.onClickReport(t);var e=Object.keys(t.currentTarget.dataset).length?t.currentTarget.dataset:t.detail.currentTarget.dataset,o=e.url,r=e.type,i=e.id,n=this.data.skuInfo.skuId,a=this.data,c=a.jxPingou,p=a.priceInfo;if(i)"shop"==r?(0,s.gotoUrl)(this,{url:"/pages/shop/index/index",params:{venderId:i}}):(0,s.gotoUrl)(this,{url:"/pages/item/detail/detail",params:{sku:i}});else{var l=o;/\/pages\/search\/subPackages\/sales\/sale/.test(l)&&(l+=(/\?/.test(l)?"&":"?")+"sku="+n+"&price="+(c&&c.pgPrice?c.pgPrice:p.jdPrice),s.reporter.reportClick(u.DETAIL_PROMOTION_SEARCH)),(0,s.gotoUrl)(this,{url:l})}this.promotionClick(e)},onLaunchApp:function(t){s.reporter.reportClick(u.CLICK_APP_COUPON_USE),this.onCloseLayer(),this.isPingouXcx||(s.reporter.reportExposure(u.EXP_APP_COUPON_KL),this.triggerEvent("onHandleKlDownload",t))},onLaunchAppError:function(t){s.reporter.reportExposure(u.EXP_APP_COUPON_KL),this.triggerEvent("onHandleKlDownload",t)},onGiftBtnClick:function(t){var e=this,o=Object.keys(t.currentTarget.dataset).length?t.currentTarget.dataset:t.detail.currentTarget.dataset,r=o.action,i=o.link,n=this.data.skuInfo&&this.data.skuInfo.venderId;"login"===r?this.triggerEvent("doLogin"):"plus_open"===r?(s.reporter.reportClick(u.CLICK_GIFT_PLUS_OPEN),(0,s.gotoUrl)(this,{url:i})):"mem_register"===r?(s.reporter.reportClick(u.CLICK_GIFT_MEMBER_OPEN),(0,l.shopMemberCard)(n).then(function(t){t&&0==t.errcode&&t.result&&t.result.oData&&t.result.oData.strOpenCardUrl?(0,s.gotoUrl)(e,{url:"https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent(""+t.result.oData.strOpenCardUrl)}):m.show({icon:"none",content:d.DEFAULT_ERROR_MSG})}).catch(function(){m.show({icon:"none",content:d.DEFAULT_ERROR_MSG})})):"shop_fav"===r&&(s.reporter.reportClick(u.CLICK_GIFT_FANS_OPEN),p.default.JD.events.trigger("ITEM_ADDFAVSHOP"))},onTapFold:function(t){var e=Object.keys(t.currentTarget.dataset).length?t.currentTarget.dataset:t.detail.currentTarget.dataset,r=e.action,i=e.type;s.reporter.reportClick("open"===r?u.CLICK_GIFT_FOLD_OPEN:u.CLICK_GIFT_FOLD_COLSE),this.setData({giftFold:o({},i,r)})},noscroll:function(){},promotionClick:function(t){s.ZwReport.click({pageId:h.PAGEID,eid:h.CLICK_PROM,eparam:{mainskuid:this.data.skuInfo.skuId,prom_id:t.promoId,promotion_type:t.promotionType,promo_tags:t.promoTags}})},couponClick:function(t){s.ZwReport.click({pageId:h.PAGEID,eid:h.CLICK_COUPON_LIST,eparam:{mainskuid:this.data.skuInfo.skuId,batchId:t.batchId,coupon_status:t.applicability?0:1}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/discount-layer/discount-layer.js'});require("pages/item/components/discount-layer/discount-layer.js");$gwx25_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_9 || [];
function gz$gwx25_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_9=true;
var x=['./pages/item/components/family-list/family-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/family-list/family-list.wxml'] = [$gwx25_XC_9, './pages/item/components/family-list/family-list.wxml'];else __wxAppCode__['pages/item/components/family-list/family-list.wxml'] = $gwx25_XC_9( './pages/item/components/family-list/family-list.wxml' );
	;__wxRoute = "pages/item/components/family-list/family-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/family-list/family-list.js";define("pages/item/components/family-list/family-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(o[e]=t[e]);return o.default=t,o}var o=require("../../../../bases/component.js"),e=t(require("../../../../common/toast/toast.js")),n=require("../../../../common/utils"),s=require("../../common/js/util/util.js"),i=t(require("../../common/constants/ptag-constants")),r=require("../../common/js/model/base-model.js"),a=t(require("../../../../common/login/loginv1.js")),c=t(require("../../common/constants/stream-constants.js"));new o.JDComponent({properties:{skinStyle:String,skuId:String,className:String,familyListState:Boolean},behaviors:[],data:{addStatus:!1},observers:{skuId:function(){this._init()}},ready:function(){this.onHandleList=(0,n.throttle)(this.onHandleList,500)},methods:{_init:function(){var t=this.data.familyListState;this.setData({addStatus:t}),s.reporter.reportExposure(t?i.EXP_FAMILY_ENTER_IN:i.EXP_FAMILY_ENTER_NOT_IN)},_showDiaLog:function(t){var o=this;this.triggerEvent("showDialog",{show:!0,selfIconCls:"icon_success",hideClose:!0,useNewStyle:!0,msg:"该商品已"+(t?"加入":"移出")+"家庭清单",confirmBtnTxt:"查看清单",cancelBtnTxt:"关闭",onConfirm:function(){(0,s.gotoUrl)(o,{url:"/pages/family/pages/shoppingList/shoppingList"}),s.reporter.reportClick(t?i.CLICK_FAMILY_CONFIRM_ADD_ENTER:i.CLICK_FAMILY_CONFIRM_REMOVE_ENTER)},onCancel:function(){s.reporter.reportClick(t?i.CLICK_FAMILY_CONFIRM_ADD_CLOSE:i.CLICK_FAMILY_CONFIRM_REMOVE_CLOSE)}})},onHandleList:function(){var t=this,o=this.data,n=o.skuId,u=o.addStatus;s.ZwReport.click({pageId:c.PAGEID,eid:c.CLICK_FAMILYLIST,eparam:{mainsku:this.data.skuId}}),u?(0,r.removeFamilyList)(n).then(function(o){o&&1==o.success?(t.setData({addStatus:!1}),t._showDiaLog(!1),s.reporter.reportExposure(i.EXP_FAMILY_CONFIRM_REMOVE)):o&&"302"==o.code?a.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){t.onHandleList()}).catch(function(t){console.log(t)}):e.show({icon:"none",content:o.message||"系统出错啦，请稍后再试"})}).catch(function(t){e.show({icon:e.ICON.WARNING,content:"移除失败,请稍后再试"})}):(0,r.addFamilyList)(n).then(function(o){o&&1==o.success?(t.setData({addStatus:!0}),t._showDiaLog(!0),s.reporter.reportExposure(i.EXP_FAMILY_CONFIRM_ADD)):o&&"302"==o.code?a.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){t.onHandleList()}).catch(function(t){console.log(t)}):e.show({icon:"none",content:o.message||"系统出错啦，请稍后再试"})}).catch(function(t){e.show({icon:e.ICON.WARNING,content:"加入失败,请稍后再试"})}),s.reporter.reportClick(u?i.CLICK_FAMILY_ENTER_IN:i.CLICK_FAMILY_ENTER_NOT_IN)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/family-list/family-list.js'});require("pages/item/components/family-list/family-list.js");$gwx25_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_10 || [];
function gz$gwx25_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'slideWarp'])
Z([[2,'?:'],[[7],[3,'videoId']],[[2,'+'],[1,'video_'],[[7],[3,'videoId']]],[1,'']])
Z([3,'onPreviewImage'])
Z([a,[3,'cover Jrolling '],[[2,'?:'],[[7],[3,'isSupportNav']],[1,'no-gutter'],[1,'']]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[1,'width:'],[[7],[3,'width']]],[1,';']],[1,'height:']],[[7],[3,'width']]],[1,';']],[[2,'?:'],[[7],[3,'isFromSharetl']],[[2,'+'],[[2,'+'],[1,'margin-top:'],[[2,'?:'],[[2,'&&'],[[7],[3,'isNotchScreen']],[[2,'!'],[[7],[3,'skinStyle']]]],[[2,'+'],[[7],[3,'statusBarHeight']],[[7],[3,'sbHeight']]],[[2,'-'],[[7],[3,'navHeight']],[1,5]]]],[1,'px;']],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'slideImages']],[3,'length']],[[7],[3,'firstScreenImg']]])
Z([3,'onSwiperChange'])
Z([1,true])
Z([3,'mod_slider'])
Z([[7],[3,'slideIdx']])
Z([1,false])
Z([[2,'?:'],[[7],[3,'firstScreenImg']],[[2,'+'],[[2,'+'],[1,'background: url('],[[7],[3,'firstScreenImg']]],[1,');background-size: 100% 100%;']],[1,'']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'mainImageInfo']],[3,'masterVideo']],[3,'show']],[[7],[3,'skinStyle']]])
Z([[2,'&&'],[[7],[3,'hasMainVideo']],[[7],[3,'skinStyle']]])
Z([3,'onShowMainVideo'])
Z([3,'mod_slider_item'])
Z([[2,'&&'],[[7],[3,'hasLiveRecVideo']],[[7],[3,'skinStyle']]])
Z(z[14])
Z(z[15])
Z([[7],[3,'slideImages']])
Z([3,'*this'])
Z([[7],[3,'defaultImg']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'slideIdx']],[1,0]],[[6],[[6],[[7],[3,'mainImageInfo']],[3,'masterVideo']],[3,'show']]])
Z([[2,'&&'],[[2,'||'],[[7],[3,'hasMainVideo']],[[7],[3,'hasLiveRecVideo']]],[[7],[3,'skinStyle']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'tagType']],[1,'image']],[[6],[[7],[3,'slideImages']],[3,'length']]])
Z([[6],[[7],[3,'slideImages']],[3,'length']])
Z([[6],[[6],[[6],[[7],[3,'mainImageInfo']],[3,'label']],[3,'leftUp']],[3,'imgUrl']])
Z([[6],[[6],[[6],[[7],[3,'mainImageInfo']],[3,'label']],[3,'rightUp']],[3,'imgUrl']])
Z([[6],[[6],[[6],[[7],[3,'mainImageInfo']],[3,'label']],[3,'leftDown']],[3,'imgUrl']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'mainImageInfo']],[3,'label']],[3,'rightDown']],[3,'imgUrl']],[[7],[3,'isPingouXcx']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'slideIdx']],[[2,'?:'],[[2,'&&'],[[7],[3,'skinStyle']],[[7],[3,'hasMainAndLiveVideo']]],[[2,'=='],[[7],[3,'slideIdx']],[[2,'+'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]]],[[2,'?:'],[[2,'&&'],[[7],[3,'hasMainOrLiveVideo']],[[7],[3,'skinStyle']]],[[2,'=='],[[7],[3,'slideIdx']],[[6],[[7],[3,'slideImages']],[3,'length']]],[[2,'=='],[[7],[3,'slideIdx']],[[2,'-'],[[6],[[7],[3,'slideImages']],[3,'length']],[1,1]]]]]],[[6],[[7],[3,'coverComments']],[3,'length']]])
Z([[7],[3,'videoToastShow']])
Z([[6],[[6],[[7],[3,'mainImageInfo']],[3,'jdliveInfo']],[3,'floatImage']])
Z([[7],[3,'mainImagePreload']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_10=true;
var x=['./pages/item/components/focus-slide/focus-slide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_10_1()
var lAK=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var bEK=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,5,e,s,gg)){oFK.wxVkey=1
var oNK=_mz(z,'swiper',['bindchange',6,'circular',1,'class',2,'current',3,'indicatorDots',4,'style',5,'swiperFlag',6],[],e,s,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,13,e,s,gg)){lOK.wxVkey=1
var tQK=_mz(z,'swiper-item',['catchtap',14,'class',1],[],e,s,gg)
var eRK=_n('slot')
_(tQK,eRK)
_(lOK,tQK)
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,16,e,s,gg)){aPK.wxVkey=1
var bSK=_mz(z,'swiper-item',['catchtap',17,'class',1],[],e,s,gg)
var oTK=_n('slot')
_(bSK,oTK)
_(aPK,bSK)
}
var xUK=_v()
_(oNK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_n('slot')
_(hYK,c1K)
return hYK
}
xUK.wxXCkey=2
_2z(z,19,oVK,e,s,gg,xUK,'item','index','*this')
lOK.wxXCkey=1
aPK.wxXCkey=1
_(oFK,oNK)
}
else if(_oz(z,21,e,s,gg)){oFK.wxVkey=2
var o2K=_n('slot')
_(oFK,o2K)
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,22,e,s,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(bEK,oHK)
if(_oz(z,23,e,s,gg)){oHK.wxVkey=1
var l3K=_v()
_(oHK,l3K)
if(_oz(z,24,e,s,gg)){l3K.wxVkey=1
}
l3K.wxXCkey=1
}
else{oHK.wxVkey=2
var a4K=_v()
_(oHK,a4K)
if(_oz(z,25,e,s,gg)){a4K.wxVkey=1
}
a4K.wxXCkey=1
}
var fIK=_v()
_(bEK,fIK)
if(_oz(z,26,e,s,gg)){fIK.wxVkey=1
}
var cJK=_v()
_(bEK,cJK)
if(_oz(z,27,e,s,gg)){cJK.wxVkey=1
}
var hKK=_v()
_(bEK,hKK)
if(_oz(z,28,e,s,gg)){hKK.wxVkey=1
}
var oLK=_v()
_(bEK,oLK)
if(_oz(z,29,e,s,gg)){oLK.wxVkey=1
}
var cMK=_v()
_(bEK,cMK)
if(_oz(z,30,e,s,gg)){cMK.wxVkey=1
}
oFK.wxXCkey=1
xGK.wxXCkey=1
oHK.wxXCkey=1
fIK.wxXCkey=1
cJK.wxXCkey=1
hKK.wxXCkey=1
oLK.wxXCkey=1
cMK.wxXCkey=1
_(lAK,bEK)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,31,e,s,gg)){aBK.wxVkey=1
}
var tCK=_v()
_(lAK,tCK)
if(_oz(z,32,e,s,gg)){tCK.wxVkey=1
}
var eDK=_v()
_(lAK,eDK)
if(_oz(z,33,e,s,gg)){eDK.wxVkey=1
}
aBK.wxXCkey=1
tCK.wxXCkey=1
eDK.wxXCkey=1
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/focus-slide/focus-slide.wxml'] = [$gwx25_XC_10, './pages/item/components/focus-slide/focus-slide.wxml'];else __wxAppCode__['pages/item/components/focus-slide/focus-slide.wxml'] = $gwx25_XC_10( './pages/item/components/focus-slide/focus-slide.wxml' );
	;__wxRoute = "pages/item/components/focus-slide/focus-slide";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/focus-slide/focus-slide.js";define("pages/item/components/focus-slide/focus-slide.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function i(e,t,i){return t in e?Object.defineProperty(e,t,{value:i,enumerable:!0,configurable:!0,writable:!0}):e[t]=i,e}var a=require("../../../../bases/component.js"),o=t(require("../../../../common/wxcontext.js")),r=require("../../../../common/utils.js"),n=require("../../../../common/fe_report/usability.js"),s=t(require("../../common/constants/ump-config")),d=require("../../common/js/util/util"),l=e(require("../../common/constants/ptag-constants")),h=t(require("../../common/js/behaviors/component.js")),c=e(require("../../common/constants/stream-constants.js")),m=require("../../common/js/util/util.js"),p=getApp()||{},u=void 0,v=void 0,I={};new a.JDComponent({options:{pureDataPattern:/^_/},properties:{isLowM:Boolean,defaultImg:String,skuId:String,videoId:String,mainImageInfo:Object,wareImages:Array,skeletonScreenImage:String,commentTags:Array,skinStyle:String,keepSameLiveVideo:Boolean,commentCountStr:String,abTest:Object,abTestTwo:Object,onlineVideoTop:{type:String,value:"250rpx"},rightUpTagTop:{type:String,value:"178rpx"},liveVideoMuted:Boolean,hideMainVideo:Boolean,scrollUnderMainImg:Boolean,notImersive:Boolean,isNotchScreen:Boolean,isSupportNav:Boolean,statusBarHeight:Number,navHeight:Number,microWidth:String},behaviors:[h.default],data:{videoToastShow:!1,videoToastText:"",_lastImgIndex:1,_firstPlay:!0,_mainVideoStopByHide:!1,_videolastTime:0,_videoSwipering:!1,_hasLoadedMainVideo:!1,isPingouXcx:d.ENV.isPingouXcx,firstScreenImg:"",slideImages:[],slideHeight:0,slideIdx:0,mainVideo:{playUrl:"",play:!1,playing:!1,isFullScreen:!1},liveVideo:{playUrl:"",btnText:"",duration:"00:00"},tagType:"mainVideo",coverComments:[],coverCommentCurIdx:0,showLive:!0,jxLiveClose:!1,jxLiveLoad:!1,liveInfo:{},mainImagePreload:"",isFromSharetl:!1,showFloatVideo:!1,floatVideoWidth:"240rpx",floatVideoHeight:"180rpx",hasLiveRecVideo:!1,hasMainVideo:!1,hasMainOrLiveVideo:!1,hasMainAndLiveVideo:!1,width:"750rpx"},observers:{"scrollUnderMainImg, mainVideo.play":function(){this._setShowFloatVideo()},microWidth:function(e){this.setData({width:e})},commentTags:function(){this._initCommentBubble()},skeletonScreenImage:function(e){this.setData({firstScreenImg:e})},hideMainVideo:function(e){e&&this.data.mainVideo.play?(this._switchVideoStatus(0),this.setData({_mainVideoStopByHide:!0})):!e&&this.data._mainVideoStopByHide&&(this._switchVideoStatus(1),this.setData({_mainVideoStopByHide:!1}))},wareImages:function(e){e&&e.length&&this._initFoucsSlide()},"mainImageInfo.liveInfo":function(e){var t=this.data,i=t.liveInfo,a=t.keepSameLiveVideo;!0===getApp()._has_picture_in_picture?this.setData({liveInfo:{}}):a&&i&&i.liveLink||this.setData({jxLiveClose:!1,liveInfo:e||{}}),(0,d.getProp)(this.data,"liveInfo.liveLink")&&d.reporter.reportExposure(l.EXP_ONLIVE_VIDEO_WINDOW)},"mainImageInfo.jdliveInfo":function(e){(0,d.getProp)(e,"floatImage")&&d.reporter.reportExposure(l.EXP_JDLIVE_ICON,{pext:"2"===(0,d.getProp)(e,"liveType")?"1":"0"})},"mainImageInfo.masterVideo.**, mainImageInfo.liverecVideo.**":function(e,t){var i=e&&e.show||!1,a=t&&t.show&&this.data.skinStyle||!1,o=i&&a||!1,r=i||a||!1;if(this.setData({hasMainVideo:i,hasLiveRecVideo:a,hasMainOrLiveVideo:r,hasMainAndLiveVideo:o,_lastImgIndex:o?2:r?1:0}),t){this.setData({"liveVideo.btnText":t.buttonName||"","liveVideo.duration":t.videoDuration||""});var n=t.ext;n&&(I.authorId=n.authorId,I.liveId=n.liveId),I.videoId=t.videoId}},tagType:function(e){e&&"liveVideo"==e&&d.reporter.reportExposure(l.EXP_LIVE_REC_VIDEO,I)}},ready:function(){var e=this;this.onHandleVideoTimeUpdate=(0,r.throttle)(this.onHandleVideoTimeUpdate,500),this.onCornerTagClick=(0,r.throttle)(this.onCornerTagClick,500),this.onVideoTouchEnd=(0,r.debounce)(this.onVideoTouchEnd,100),1154==p.scene&&(this.setData({isFromSharetl:!0}),"android"==d.ENV.platform&&this.setData({sbHeight:10})),this.$setTimeout(function(){!(0,d.getProp)(e.data,"mainVideo.playUrl")&&(0,d.getProp)(e.data,"mainImageInfo.masterVideo.playUrl")&&(e.setData({"mainVideo.playUrl":(0,d.getProp)(e.data,"mainImageInfo.masterVideo.playUrl")}),console.log("【商详v3】【focus-slide组件】加载主图视频")),!(0,d.getProp)(e.data,"liveVideo.playUrl")&&(0,d.getProp)(e.data,"mainImageInfo.liverecVideo.playUrl")&&(e.setData({"liveVideo.playUrl":(0,d.getProp)(e.data,"mainImageInfo.liverecVideo.playUrl")}),console.log("【商详v3】【focus-slide组件】加载主播讲解视频")),e.properties.videoId&&e.setViewportListener(),wx.getNetworkType({success:function(t){if("wifi"==t.networkType&&(0,d.getProp)(e.data,"mainImageInfo.masterVideo.playUrl")){var i=e.properties.abTest;m.goldReport.exposure({pageId:c.PAGEID,eid:c.EXP_MAINPICTUREVIDEOEXPO,eparam:{mainsku:e.data.skuId}},{abtest:i})}}});var t=e.properties.abTestTwo;t&&m.goldReport.exposure({pageId:c.PAGEID,eid:c.EXP_MAINSHIPIN,eparam:{mainsku:e.data.skuId}},{abtest:t})},1e3)},methods:{setViewportListener:function(){this.onShowMainVideo()},_initFoucsSlide:function(){var e=this;this.setData({_mainVideoStopByHide:!1,_videolastTime:0,"mainVideo.playUrl":"","liveVideo.playUrl":""}),this._switchVideoStatus(0),!(0,d.getProp)(this.data,"mainVideo.playUrl")&&(0,d.getProp)(this.data,"mainImageInfo.masterVideo.playUrl")&&this.$setTimeout(function(){e.setData({"mainVideo.playUrl":(0,d.getProp)(e.data,"mainImageInfo.masterVideo.playUrl")}),console.log("【商详v3】【focus-slide组件】加载主图视频"),!(0,d.getProp)(e.data,"liveVideo.playUrl")&&(0,d.getProp)(e.data,"mainImageInfo.liverecVideo.playUrl")&&e.setData({"liveVideo.playUrl":(0,d.getProp)(e.data,"mainImageInfo.liverecVideo.playUrl")})},3e3);var t=this.data,i=t.isLowM,a=t.wareImages;a.length&&this.setData({mainImagePreload:i?a[0].small:a[0].big}),!this._mainVideoCtx&&(this._mainVideoCtx=o.default.createVideoContext("mainVideo",this)),!this._liveVideoCtx&&(this._liveVideoCtx=o.default.createVideoContext("liveVideo",this)),this.videoCtx=this.hasMainVideo?this._mainVideoCtx:this.hasLiveRecVideo?this._liveVideoCtx:this._mainVideoCtx,this.setData({slideHeight:(0,d.getClientInfo)().windowWidth}),this._checkoutPauseStatus(),this.$setTimeout(function(){e._handleSlideIdxChange(0)})},_initCommentBubble:function(){var e=this.data.commentTags,t=void 0===e?[]:e;if(t.length){var i=[];t.forEach(function(e){e.canBeFiltered&&e.name&&i.push({name:e.name,idx:i.length})}),i.length>2&&i.length%2&&(i=i.concat(i)),i=(0,r.chunk)(i,2),this.setData({coverComments:i})}},_playCoverReviewAnim:function(){var e=this,t=this.data,i=t.coverCommentCurIdx,a=t.coverComments,o=i<a.length-1?i+1:0;a.length<=1||(this.setData({coverCommentCurIdx:o}),u&&this.$clearTimeout(u),u=this.$setTimeout(function(){e._playCoverReviewAnim()},3500))},_setShowFloatVideo:function(){var e=this.data,t=e.scrollUnderMainImg,i=e.mainVideo,a=void 0===i?{}:i;this.setData({showFloatVideo:t&&a.playing})},_handleImagePreload:function(e){var t=this,i=this.data,a=i.wareImages,o=void 0===a?[]:a,r=i.skuId,l=i.isLowM;this.setData({mainImagePreload:""}),e&&o.splice(0,1);var h=o.map(function(e,t){var i=l?e.small:e.big;return{src:i,showSrc:[0,1,o.length-1].includes(t)?i:""}});this.setData({slideImages:h}),(0,d.nextTick)(function(){t.setData({firstScreenImg:""})},500),e&&(0,n.umpBiz)({bizid:s.default.BIZ_ID_WQVUE,operation:s.default.mainImgFail,result:"0",message:"首张主图加载失败：skuId="+r+";focusImages="+o})},_handleSlideIdxChange:function(){var e=this,t=1*(arguments.length>0&&void 0!==arguments[0]?arguments[0]:0)||0;this.setData({slideIdx:t});var a=this.data,o=a.slideImages,r=a.hasLiveRecVideo,n=a.hasMainAndLiveVideo,s=a.hasMainOrLiveVideo,h=a.skinStyle,c=o.length,m=s&&h,p=n&&h?c+1:m?c:c-1;!n||0!=t&&1!=t?s&&0==t?(this.setData({tagType:r?"liveVideo":"mainVideo"}),this.videoCtx=r?this._liveVideoCtx:this._mainVideoCtx):(this.setData({tagType:"image"}),!h&&(this.videoCtx=this._mainVideoCtx)):(this.setData({tagType:0==t?"mainVideo":"liveVideo"}),this.videoCtx=0==t?this._mainVideoCtx:this._liveVideoCtx),(0,d.nextTick)(function(){(c>1||m)&&t==p?(d.reporter.reportExposure(l.COVER_REVIEW_EXP),e.setData({coverCommentCurIdx:-1}),e._playCoverReviewAnim()):e.$clearTimeout(u);var a=n&&h?t-2:m?t-1:t;[a-1,a,a+1].forEach(function(t){o[t]&&!o[t].showSrc&&e.setData(i({},"slideImages["+t+"].showSrc",o[t].src))})})},_switchVideoStatus:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;1==e?(d.reporter.reportExposure(l.EXP_MAIN_VIDEO_PLAY),this.setData({"mainVideo.play":!0}),this.videoCtx&&this.videoCtx.play()):(this.setData({"mainVideo.play":!1}),this.videoCtx&&this.videoCtx.pause()),this.triggerEvent("onUpdateVideoStatus",e)},_checkoutPauseStatus:function(){this.data.mainVideo.play||this.properties.mainImageInfo.masterVideoAutostart||this._switchVideoStatus(0)},onHandleVideoTimeUpdate:function(e){var t=this,i=e.detail.currentTime,a=void 0===i?0:i;Math.abs(1*a-1*this.data._videolastTime)>1.5&&(this.setData({_videoSwipering:!0}),v&&this.$clearTimeout(v),v=this.$setTimeout(function(){t.setData({_videoSwipering:!1})},1e3)),this.setData({_videolastTime:a})},onPreviewImage:function(){var e=this.data,t=e.slideImages,i=e.slideIdx,a=e.hasMainOrLiveVideo,r=e.hasMainAndLiveVideo,n=e.skinStyle,s=t.map(function(e){return e.src.replace(/(\/)(?:s\d+x\d+_)?(jfs\/)/,"$1$2")});d.reporter.reportClick(l.MAIN_IMAGE_CLICK,{slideIdx:i});var h=r&&n?i-2:a&&n?i-1:i;s.length&&o.default.previewImage({current:s[h],urls:s})},onImagePreload:function(){this._handleImagePreload()},onImagePreloadError:function(e){this._handleImagePreload(!0)},onSwiperChange:function(e){var t=this;"touch"==e.detail.source&&(this._handleSlideIdxChange(e.detail.current),"liveVideo"===this.data.tagType&&d.reporter.reportClick(l.CLICK_LIVE_REC_VIDEO,I),(0,d.nextTick)(function(){var e=t.data,i=e.slideImages,a=void 0===i?[]:i,o=e.slideIdx,r=e.skinStyle,n=e.hasMainAndLiveVideo,s=e.hasMainOrLiveVideo&&r,h=a.length,c=n&&r?h+1:s?h:h-1;(h>1||s)&&o==c?(d.reporter.reportExposure(l.COVER_REVIEW_EXP),t.setData({coverCommentCurIdx:-1}),t._playCoverReviewAnim()):t.$clearTimeout(u)}))},onChangeTag:function(e){var t=e.currentTarget.dataset.type,i=this.data,a=i._lastImgIndex,o=i.mainVideo,r=i.tagType,n=i.slideIdx,s=i.hasMainVideo,h=i.hasLiveRecVideo;if(r!==t){var c=0;"image"===t?(o.play&&this._switchVideoStatus(0),c=a,d.reporter.reportClick(l.CLICK_IMG_TAG)):"liveVideo"==t?(this.videoCtx=this._liveVideoCtx,this.setData({_lastImgIndex:"image"==r?n:a}),c=s&&h?1:0,d.reporter.reportClick(l.CLICK_LIVE_REC_VIDEO,I)):(c=0,this.videoCtx=this._mainVideoCtx,this.setData({_lastImgIndex:"image"==r?n:a}),d.reporter.reportClick(l.CLICK_MAIN_VIDEO_TAG)),this.setData({slideIdx:c,tagType:t})}},onShowMainVideo:function(e){var t=this,i=this.data,a=i.tagType,o=i.hasMainVideo,r=i.hasLiveRecVideo;"mainVideo"==a&&!o||"liveVideo"==a&&!r||(!(0,d.getProp)(this.data,"mainVideo.playUrl")&&(0,d.getProp)(this.data,"mainImageInfo.masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,d.getProp)(this.data,"mainImageInfo.masterVideo.playUrl")}),!(0,d.getProp)(this.data,"liveVideo.playUrl")&&(0,d.getProp)(this.data,"mainImageInfo.liverecVideo.playUrl")&&this.setData({"liveVideo.playUrl":(0,d.getProp)(this.data,"mainImageInfo.liverecVideo.playUrl")}),e&&d.ZwReport.click({pageId:c.PAGEID,eid:c.Click_W_jdgwxcx_productdetail_mainshipin,eparam:{mainsku:this.data.skuId}}),wx.getNetworkType({success:function(i){var a=i.networkType;if(console.log("networkType--------\x3e11",a),"none"==a&&t.data._firstPlay)return t.setData({videoToastShow:!0,videoToastText:"网络异常，请检查网络后播放"}),t.$clearTimeout(t._videoTimeoutId),void(t._videoTimeoutId=t.$setTimeout(function(){t.setData({videoToastShow:!1})},2e3));if("wifi"!=a||t.properties.mainImageInfo.masterVideoAutostart||e){if("wifi"!==a){if(!t.properties.showVideoId&&!e)return;t.data._firstPlay&&e&&(t.setData({videoToastShow:!0,videoToastText:"当前为非WiFi网络，请注意流量消耗"}),t.$clearTimeout(t._videoTimeoutId),t._videoTimeoutId=t.$setTimeout(function(){t.setData({videoToastShow:!1})},2e3))}t._switchVideoStatus(1),t.setData({_firstPlay:!1,offVideo:!1}),e?t.triggerEvent("changeVideoId",e):t.setData({autoPlay:!0})}}}))},onShowCover:function(){this.data.mainVideo.isFullScreen&&this.videoCtx.exitFullScreen(),this._switchVideoStatus(0)},onToggleNav:function(e){var t=e.detail.fullScreen;this.setData({"mainVideo.isFullScreen":t})},onCancalPlay:function(){"liveVideo"==this.data.tagType?d.reporter.reportClick(l.EXIT_LIVE_REC_VIDEO,I):d.reporter.reportClick(l.MAIN_VIDEO_CANCEL_PLAY),this._switchVideoStatus(0)},onHandleVideoPause:function(){this.setData({"mainVideo.playing":!1})},onHandleVideoPlay:function(){this.setData({"mainVideo.playing":!0})},onVideoTouchStart:function(e){var t=e.touches[0];this.clientStartX=t.clientX},onVideoTouchEnd:function(e){var t=e.changedTouches[0].clientX;if(!this.data._videoSwipering){var i=this.data,a=i.slideIdx,o=i.hasMainAndLiveVideo,r=i.skinStyle,n=(0,d.getProp)(this.data,"slideImages.length")||1;if(t-this.clientStartX>80){var s=o&&0==a?n+1:r?n:n-1;s=1==a&&r?0:s,this._handleSlideIdxChange(s),this._switchVideoStatus(0),d.reporter.reportClick(l.MAIN_VIDEO_CHECKOUT_IMAGES)}this.clientStartX-t>80&&(this._handleSlideIdxChange(a+1),this._switchVideoStatus(0),d.reporter.reportClick(l.MAIN_VIDEO_CHECKOUT_IMAGES))}},onHandleLoadedmetadata:function(e){var t=e.detail,i=t.width,a=t.height,o="240rpx",r="180rpx";i>a?(o=180/a*i+"rpx",r="180rpx"):(o="180rpx",r=180/i*a+"rpx"),this.setData({floatVideoWidth:o,floatVideoHeight:r})},onGotoReview:function(){this.triggerEvent("onChangeCpart",{cpart:"comment"}),d.reporter.reportClick(l.COVER_REVIEW_CLICK)},onCornerTagClick:function(e){var t=e.currentTarget.dataset,i=t.tourl;switch(t.flag){case"scene":d.reporter.reportClick(l.DETAIL_SCENE);break;case"ebook":d.reporter.reportClick(l.DETAIL_EBOOK_PREVIEW);break;case"alloverimg":d.reporter.reportClick(l.DETAIL_ALLIMG);break;case"3D":d.reporter.reportClick(l.DETAIL_3D_IMG)}i&&(0,d.gotoUrl)(this,{url:i})},onLiveStateChange:function(e){var t=e.detail.code;2004==t||2005==t?this.setData({jxLiveLoad:!0}):-2301==t&&this.setData({jxLiveClose:!0})},onLiveError:function(e){this.setData({showLive:!1})},onLiveClick:function(e){d.reporter.reportClick(l.CLICK_ONLIVE_VIDEO_WINDOW);var t=e.currentTarget.dataset.url;t&&(0,d.gotoUrl)(this,{url:t})},onLiveClose:function(){d.reporter.reportClick(l.CLICK_ONLIVE_VIDEO_WINDOW_CLOSE),this.setData({jxLiveClose:!0}),this.triggerEvent("onLiveClose")},onJdLiveClick:function(e){d.reporter.reportClick(l.CLICK_JDLIVE_ICON,{pext:"2"===(0,d.getProp)(this.data,"mainImageInfo.jdliveInfo.liveType")?"1":"0"});var t=e.currentTarget.dataset.url;t&&(0,d.gotoUrl)(this,{url:t})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/focus-slide/focus-slide.js'});require("pages/item/components/focus-slide/focus-slide.js");$gwx25_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_11 || [];
function gz$gwx25_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'afterDiscount']],[[6],[[7],[3,'item']],[3,'showPrice']]],[[2,'<'],[[6],[[6],[[6],[[7],[3,'item']],[3,'showPrice']],[1,0]],[3,'length']],[1,6]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'jdPrice']],[[6],[[7],[3,'item']],[3,'afterDiscount']]],[[2,'<'],[[6],[[6],[[6],[[7],[3,'item']],[3,'showPrice']],[1,0]],[3,'length']],[1,6]]])
Z([[7],[3,'show']])
Z([a,[3,'detail-guess '],[[7],[3,'skinStyle']]])
Z([3,'detailGuessWrap'])
Z([a,[3,'detail-guess__content '],[[2,'&&'],[[2,'<'],[[6],[[7],[3,'scale']],[3,'scaleX']],[1,1]],[1,'scale']]])
Z([[2,'!='],[[7],[3,'tabIdx']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'guessYouLike']],[3,'style']],[1,'1']])
Z([3,'swiperGuessYouLike'])
Z([3,'detail-guess__swiper'])
Z([3,'i'])
Z([3,'ul'])
Z([[6],[[7],[3,'guessYouLike']],[3,'list']])
Z(z[11])
Z([3,'idx'])
Z([3,'li'])
Z([[7],[3,'ul']])
Z(z[11])
Z([3,'index'])
Z([[7],[3,'li']])
Z([3,'sku'])
Z([3,'guessYouLikeGotoDetail'])
Z([3,'detail-guess__swiper-item-li'])
Z([[6],[[7],[3,'item']],[3,'click_url']])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[7],[3,'i']])
Z([[7],[3,'idx']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'isPingou']])
Z([[6],[[7],[3,'item']],[3,'skuName']])
Z([[6],[[7],[3,'item']],[3,'pps']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[6],[[7],[3,'item']],[3,'sku']])
Z([a,[3,'wrap '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'source']],[1,'1']],[1,'black_bot'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'isYuyue']])
Z([3,'detail-guess__swiper-item-price adaption_color_red'])
Z([[6],[[7],[3,'item']],[3,'isHidePrice']])
Z([[9],[[9],[[8],'isPingouXcx',[[7],[3,'isPingouXcx']]],[[8],'priceMark',[[7],[3,'priceMark']]]],[[8],'item',[[7],[3,'item']]]])
Z(z[0])
Z([[2,'=='],[[6],[[7],[3,'guessYouLike']],[3,'style']],[1,'2']])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[11])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[21])
Z(z[20])
Z(z[21])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'type']],[1,'more']])
Z(z[22])
Z(z[23])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([a,z[34][1],z[34][2]])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[0])
Z([[2,'=='],[[6],[[7],[3,'guessYouLike']],[3,'style']],[1,'3']])
Z(z[9])
Z([3,'detail-guess__swiper new-style'])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[11])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[21])
Z(z[19])
Z(z[20])
Z(z[19])
Z(z[22])
Z(z[23])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z([3,'mask-price'])
Z(z[37])
Z(z[38])
Z(z[0])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[11])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[21])
Z(z[20])
Z(z[19])
Z(z[51])
Z(z[22])
Z(z[23])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[94])
Z(z[37])
Z(z[38])
Z(z[0])
Z([[2,'>'],[[6],[[6],[[7],[3,'guessYouLike']],[3,'list']],[3,'length']],[1,1]])
Z([[7],[3,'showMore']])
Z([a,z[6][1],z[6][2]])
Z([[2,'!='],[[7],[3,'tabIdx']],[1,1]])
Z([3,'swiperUsedGoods'])
Z(z[10])
Z([3,'ulIdx'])
Z(z[12])
Z([[6],[[7],[3,'usedGoods']],[3,'list']])
Z(z[130])
Z(z[15])
Z([3,'item'])
Z(z[17])
Z([3,'skuId'])
Z([3,'gotoDetailUsedGoods'])
Z(z[23])
Z([[6],[[7],[3,'item']],[3,'mainImgPath']])
Z(z[27])
Z([[6],[[7],[3,'item']],[3,'productName']])
Z([[7],[3,'ulIdx']])
Z(z[32])
Z([[6],[[7],[3,'item']],[3,'skuId']])
Z(z[38])
Z(z[0])
Z([[2,'>'],[[6],[[6],[[7],[3,'usedGoods']],[3,'list']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_11=true;
var x=['./pages/item/components/guess-you-like/guess-you-like.wxml'];d_[x[0]]={}
d_[x[0]]["price"]=function(e,s,r,gg){
var z=gz$gwx25_XC_11_1()
var b=x[0]+':price'
r.wxVkey=b
gg.f=$gdc(f_["./pages/item/components/guess-you-like/guess-you-like.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_11_1()
var e6K=_v()
_(r,e6K)
if(_oz(z,3,e,s,gg)){e6K.wxVkey=1
var b7K=_mz(z,'view',['class',4,'id',1],[],e,s,gg)
var o8K=_mz(z,'view',['class',6,'hidden',1],[],e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,8,e,s,gg)){x9K.wxVkey=1
var cBL=_mz(z,'swiper',['bindchange',9,'class',1],[],e,s,gg)
var hCL=_v()
_(cBL,hCL)
var oDL=function(oFL,cEL,lGL,gg){
var tIL=_v()
_(lGL,tIL)
var eJL=function(oLL,bKL,xML,gg){
var fOL=_v()
_(xML,fOL)
var cPL=function(oRL,hQL,cSL,gg){
var lUL=_mz(z,'view',['bindtap',22,'class',1,'data-click-url',2,'data-cover',3,'data-i',4,'data-idx',5,'data-index',6,'data-is-pingou',7,'data-name',8,'data-pps',9,'data-price',10,'data-sku',11],[],oRL,hQL,gg)
var aVL=_n('view')
_rz(z,aVL,'class',34,oRL,hQL,gg)
var tWL=_v()
_(aVL,tWL)
if(_oz(z,35,oRL,hQL,gg)){tWL.wxVkey=1
}
var eXL=_n('view')
_rz(z,eXL,'class',36,oRL,hQL,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,37,oRL,hQL,gg)){bYL.wxVkey=1
}
else{bYL.wxVkey=2
var oZL=_v()
_(bYL,oZL)
var x1L=_oz(z,39,oRL,hQL,gg)
var o2L=_gd(x[0],x1L,e_,d_)
if(o2L){
var f3L=_1z(z,38,oRL,hQL,gg) || {}
var cur_globalf=gg.f
oZL.wxXCkey=3
o2L(f3L,f3L,oZL,gg)
gg.f=cur_globalf
}
else _w(x1L,x[0],58,58)
}
bYL.wxXCkey=1
_(aVL,eXL)
tWL.wxXCkey=1
_(lUL,aVL)
_(cSL,lUL)
return cSL
}
fOL.wxXCkey=2
_2z(z,20,cPL,oLL,bKL,gg,fOL,'item','index','sku')
return xML
}
tIL.wxXCkey=2
_2z(z,17,eJL,oFL,cEL,gg,tIL,'li','idx','i')
return lGL
}
hCL.wxXCkey=2
_2z(z,13,oDL,e,s,gg,hCL,'ul','i','i')
_(x9K,cBL)
}
else if(_oz(z,40,e,s,gg)){x9K.wxVkey=2
var c4L=_v()
_(x9K,c4L)
var h5L=function(c7L,o6L,o8L,gg){
var a0L=_v()
_(o8L,a0L)
var tAM=function(bCM,eBM,oDM,gg){
var oFM=_v()
_(oDM,oFM)
var fGM=function(hIM,cHM,oJM,gg){
var oLM=_v()
_(oJM,oLM)
if(_oz(z,51,hIM,cHM,gg)){oLM.wxVkey=1
var lMM=_mz(z,'view',['bindtap',52,'class',1,'data-cover',2,'data-i',3,'data-idx',4,'data-index',5,'data-is-pingou',6,'data-name',7,'data-pps',8,'data-price',9,'data-sku',10],[],hIM,cHM,gg)
var aNM=_n('view')
_rz(z,aNM,'class',63,hIM,cHM,gg)
var tOM=_v()
_(aNM,tOM)
if(_oz(z,64,hIM,cHM,gg)){tOM.wxVkey=1
}
var ePM=_n('view')
_rz(z,ePM,'class',65,hIM,cHM,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,66,hIM,cHM,gg)){bQM.wxVkey=1
}
else{bQM.wxVkey=2
var oRM=_v()
_(bQM,oRM)
var xSM=_oz(z,68,hIM,cHM,gg)
var oTM=_gd(x[0],xSM,e_,d_)
if(oTM){
var fUM=_1z(z,67,hIM,cHM,gg) || {}
var cur_globalf=gg.f
oRM.wxXCkey=3
oTM(fUM,fUM,oRM,gg)
gg.f=cur_globalf
}
else _w(xSM,x[0],99,58)
}
bQM.wxXCkey=1
_(aNM,ePM)
tOM.wxXCkey=1
_(lMM,aNM)
_(oLM,lMM)
}
oLM.wxXCkey=1
return oJM
}
oFM.wxXCkey=2
_2z(z,49,fGM,bCM,eBM,gg,oFM,'item','index','sku')
return oDM
}
a0L.wxXCkey=2
_2z(z,47,tAM,c7L,o6L,gg,a0L,'li','idx','sku')
return o8L
}
c4L.wxXCkey=2
_2z(z,43,h5L,e,s,gg,c4L,'ul','i','i')
}
else if(_oz(z,69,e,s,gg)){x9K.wxVkey=3
var cVM=_mz(z,'swiper',['bindchange',70,'class',1],[],e,s,gg)
var hWM=_v()
_(cVM,hWM)
var oXM=function(oZM,cYM,l1M,gg){
var t3M=_v()
_(l1M,t3M)
var e4M=function(o6M,b5M,x7M,gg){
var f9M=_v()
_(x7M,f9M)
var c0M=function(oBN,hAN,cCN,gg){
var lEN=_mz(z,'view',['bindtap',83,'class',1,'data-cover',2,'data-i',3,'data-idx',4,'data-index',5,'data-is-pingou',6,'data-name',7,'data-pps',8,'data-price',9,'data-sku',10],[],oBN,hAN,gg)
var aFN=_n('view')
_rz(z,aFN,'class',94,oBN,hAN,gg)
var tGN=_v()
_(aFN,tGN)
if(_oz(z,95,oBN,hAN,gg)){tGN.wxVkey=1
}
else{tGN.wxVkey=2
var eHN=_v()
_(tGN,eHN)
var bIN=_oz(z,97,oBN,hAN,gg)
var oJN=_gd(x[0],bIN,e_,d_)
if(oJN){
var xKN=_1z(z,96,oBN,hAN,gg) || {}
var cur_globalf=gg.f
eHN.wxXCkey=3
oJN(xKN,xKN,eHN,gg)
gg.f=cur_globalf
}
else _w(bIN,x[0],138,62)
}
tGN.wxXCkey=1
_(lEN,aFN)
_(cCN,lEN)
return cCN
}
f9M.wxXCkey=2
_2z(z,81,c0M,o6M,b5M,gg,f9M,'item','index','index')
return x7M
}
t3M.wxXCkey=2
_2z(z,78,e4M,oZM,cYM,gg,t3M,'li','idx','sku')
return l1M
}
hWM.wxXCkey=2
_2z(z,74,oXM,e,s,gg,hWM,'ul','i','i')
_(x9K,cVM)
}
else{x9K.wxVkey=4
var oLN=_v()
_(x9K,oLN)
var fMN=function(hON,cNN,oPN,gg){
var oRN=_v()
_(oPN,oRN)
var lSN=function(tUN,aTN,eVN,gg){
var oXN=_v()
_(eVN,oXN)
var xYN=function(f1N,oZN,c2N,gg){
var o4N=_v()
_(c2N,o4N)
if(_oz(z,108,f1N,oZN,gg)){o4N.wxVkey=1
var c5N=_mz(z,'view',['bindtap',109,'class',1,'data-cover',2,'data-i',3,'data-idx',4,'data-index',5,'data-is-pingou',6,'data-name',7,'data-pps',8,'data-price',9,'data-sku',10],[],f1N,oZN,gg)
var o6N=_n('view')
_rz(z,o6N,'class',120,f1N,oZN,gg)
var l7N=_v()
_(o6N,l7N)
if(_oz(z,121,f1N,oZN,gg)){l7N.wxVkey=1
}
else{l7N.wxVkey=2
var a8N=_v()
_(l7N,a8N)
var t9N=_oz(z,123,f1N,oZN,gg)
var e0N=_gd(x[0],t9N,e_,d_)
if(e0N){
var bAO=_1z(z,122,f1N,oZN,gg) || {}
var cur_globalf=gg.f
a8N.wxXCkey=3
e0N(bAO,bAO,a8N,gg)
gg.f=cur_globalf
}
else _w(t9N,x[0],175,62)
}
l7N.wxXCkey=1
_(c5N,o6N)
_(o4N,c5N)
}
o4N.wxXCkey=1
return c2N
}
oXN.wxXCkey=2
_2z(z,106,xYN,tUN,aTN,gg,oXN,'item','index','index')
return eVN
}
oRN.wxXCkey=2
_2z(z,104,lSN,hON,cNN,gg,oRN,'li','idx','sku')
return oPN
}
oLN.wxXCkey=2
_2z(z,100,fMN,e,s,gg,oLN,'ul','i','i')
}
var o0K=_v()
_(o8K,o0K)
if(_oz(z,124,e,s,gg)){o0K.wxVkey=1
}
var fAL=_v()
_(o8K,fAL)
if(_oz(z,125,e,s,gg)){fAL.wxVkey=1
}
x9K.wxXCkey=1
o0K.wxXCkey=1
fAL.wxXCkey=1
_(b7K,o8K)
var oBO=_mz(z,'view',['class',126,'hidden',1],[],e,s,gg)
var oDO=_mz(z,'swiper',['bindchange',128,'class',1],[],e,s,gg)
var fEO=_v()
_(oDO,fEO)
var cFO=function(oHO,hGO,cIO,gg){
var lKO=_v()
_(cIO,lKO)
var aLO=function(eNO,tMO,bOO,gg){
var xQO=_mz(z,'view',['bindtap',138,'class',1,'data-cover',2,'data-idx',3,'data-name',4,'data-pIdx',5,'data-price',6,'data-sku',7],[],eNO,tMO,gg)
var oRO=_v()
_(xQO,oRO)
var fSO=_oz(z,147,eNO,tMO,gg)
var cTO=_gd(x[0],fSO,e_,d_)
if(cTO){
var hUO=_1z(z,146,eNO,tMO,gg) || {}
var cur_globalf=gg.f
oRO.wxXCkey=3
cTO(hUO,hUO,oRO,gg)
gg.f=cur_globalf
}
else _w(fSO,x[0],223,46)
_(bOO,xQO)
return bOO
}
lKO.wxXCkey=2
_2z(z,136,aLO,oHO,hGO,gg,lKO,'item','idx','skuId')
return cIO
}
fEO.wxXCkey=2
_2z(z,132,cFO,e,s,gg,fEO,'ul','ulIdx','ulIdx')
_(oBO,oDO)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,148,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
_(b7K,oBO)
_(e6K,b7K)
}
e6K.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/guess-you-like/guess-you-like.wxml'] = [$gwx25_XC_11, './pages/item/components/guess-you-like/guess-you-like.wxml'];else __wxAppCode__['pages/item/components/guess-you-like/guess-you-like.wxml'] = $gwx25_XC_11( './pages/item/components/guess-you-like/guess-you-like.wxml' );
	;__wxRoute = "pages/item/components/guess-you-like/guess-you-like";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/guess-you-like/guess-you-like.js";define("pages/item/components/guess-you-like/guess-you-like.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r]);return t.default=e,t}function t(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}var r=function(){function e(e,t){var r=[],i=!0,s=!1,o=void 0;try{for(var n,a=e[Symbol.iterator]();!(i=(n=a.next()).done)&&(r.push(n.value),!t||r.length!==t);i=!0);}catch(e){s=!0,o=e}finally{try{!i&&a.return&&a.return()}finally{if(s)throw o}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=require("../../../../bases/component.js"),s=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/Ptag/report_manager_wqvue")),o=require("../../common/js/util/util.js"),n=e(o),a=e(require("../../common/constants/ptag-constants")),u=require("../../common/js/model/base-model.js"),c=require("../../../../common/utils.js"),d=require("../../../../common/numberp.js"),p=require("../../../../common/fe_helper.js"),l=e(require("../../common/constants/stream-constants.js")),f=require("../../common/js/handler/handleGoldRepData"),g="",h=[];new i.JDComponent({_enableTags:[],_isNewStyle:!1,_reportAdGoodsFlag:!1,_reportAdGoods:[],_screenWidth:0,_screenHeight:0,properties:{skinStyle:String,skuId:String,category:Array,isZiying:Boolean,querys:Object,jdPrice:String,venderId:String,abTest:{type:Object,value:{}},scale:{type:Object,value:{}},skin:{type:Object,value:{}},fData:{type:Object,value:{}},recIds:{type:Object,value:{}}},option:{pureDataPattern:/^_/},data:{_guessLoadedImgs:[],_isPinyoulike:n.ENV.isPingouXcx,show:!0,isPingouXcx:n.ENV.isPingouXcx,priceMark:"￥",guessYouLike:{list:[],current:0,style:1,impr:""},tabItems:[],tabIdx:0,usedGoods:{list:[],current:0},showMore:!1},observers:{skuId:function(e){e&&this.init()}},detached:function(){h.length&&h.forEach(function(e){e&&e.disconnect&&e.disconnect()}),h=[]},methods:{init:function(){var e=this,t=this.data,i=t.category,s=t.skuId,o=[this.queryShowNewGuess(i),this.fetchTabsConfig()];Promise.all(o).then(function(t){var i=r(t,2),o=i[0],n=i[1];e._enableTags=n,e._isNewStyle=!!o,e.initRecommendData(s)}).catch(function(){e.setData({show:!1}),e.triggerEvent("onShowAsyncFloor",!1)})},fetchTabsConfig:function(){return(0,u.getPpmsData)("_recommendTabsSwitch").then(function(e){return e||[]}).catch(function(){return[]})},initRecommendData:function(e){var t=this;if(e){var i=[this.getGuessYouLikeData()];i.push(this.getTabsStatus("tkes")?this.getUsedWareRecommend(e):Promise.resolve([])),Promise.all(i).then(function(e){var i=r(e,2),s=i[0],o=i[1],u=[],c=0;s&&s.list&&(u.push({id:0,name:"猜你喜欢"}),s.list.forEach(function(e){e.forEach(function(e){e.forEach(function(e){e.imgurl=""})})}),t.setData({"guessYouLike.list":s.list,"guessYouLike.style":s.style,"guessYouLike.impr":s.impr}),n.nextTick(function(){t.initReport(s.list)}),t._guessLoadedImgs=new Array(s.list.length).fill(!1)),o&&o.length&&(u.push({id:1,name:"同款二手"}),n.reporter.reportExposure(a.USED_GOODS_EXP),t.setData({"usedGoods.list":o})),u.length?(c=u[0].id,t.setData({show:!0}),t.triggerEvent("onShowAsyncFloor",!0)):(t.setData({show:!1}),t.triggerEvent("onShowAsyncFloor",!1)),t.setData({tabItems:u,tabIdx:c}),n.nextTick(function(){var e=wx.createIntersectionObserver(t);e.relativeToViewport({bottom:300}).observe("#detailGuessWrap",function(r){if(r.intersectionRatio>0&&r.intersectionRatio>0){if(t._guessLoadedImgs.length>0){var i=t.data.guessYouLike.list[0];i.forEach(function(e){e.forEach(function(e){e.imgurl=e.img})}),t.setData({"guessYouLike.list[0]":i}),t._guessLoadedImgs[0]=!0}e.disconnect()}})})}).catch(function(e){console.error("【商详v3】猜你喜欢、同款二手处理报错：",e),t.setData({show:!1}),t.triggerEvent("onShowAsyncFloor",!1)})}},switchTab:function(e){var t=e.currentTarget.dataset.tab,r=void 0===t?0:t;this.setData({tabIdx:r})},getTabsStatus:function(e){var t=this.data,r=t.category,i=t.venderId,s=(this._enableTags||[]).filter(function(t){return t.tabId===e});return!s||!s.length||(s[0].cid1s.split("|").indexOf(r[0])>=0||s[0].cid2s.split("|").indexOf(r[1])>=0||s[0].cid3s.split("|").indexOf(r[2])>=0||s[0].venderId.split("|").indexOf(i)>=0)},report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=1==t.action,i=n.getProp(this.data,"guessYouLike.impr"),o=r?n.getProp(e,"ext.click_url")||"":"",a=e.source||n.getProp(e,"ext.rp.source")||"",u={source:a};r?Object.assign(u,{clk:o}):Object.assign(u,{impr:i}),1==t.action&&1==a&&(u.operation=this.properties.recIds&&this.properties.recIds.guessLikeRecId||("qq"==getApp().appType?this.data.isZiying?"20250":"20251":this.data.isZiying?"10250":"10251")),s.default.guessyouLike(u)},initReport:function(e){var t=this,r=(this.data.property||{}).isPingou,i=[];if(Array.isArray(e)){e.forEach(function(e){e.forEach(function(e){Array.isArray(e)?e.forEach(function(e){i.push(n.getProp(e,"ext.rp.source"))}):i.push(n.getProp(e,"ext.rp.source"))})}),i.length&&this.report({source:i.join(",")},{action:0}),r&&n.reporter.reportExposure(a.EXP_GUESS_YOU_LICK_FLOOR);var u=50+(r?40:0);if(this.data._isPinyoulike){var c=function(e,t,r){var i=void 0,s=function(){},o=function(){"function"==typeof r&&r(),s()};i=e.createIntersectionObserver({thresholds:[.25]}),s=function(){i&&("function"==typeof i.disconnect&&i.disconnect(),i=null)};try{i.relativeToViewport({top:-42,bottom:-1*u}).observe(t,o)}catch(e){o()}return{disconnect:s}};(this.data.guessYouLike.list||[]).forEach(function(e,r){e.length&&e.forEach(function(e,i){var o=c(t,"#itemUl"+r+"-"+i,function(){var o=[];e.forEach(function(e,s){if(e.needReport){var n=e.ext,a=void 0===n?{}:n,u=e.pps,c=e.sku,d=a.expose_url,p=a.rp,l=void 0===p?{}:p,f=l.source,g=l.ad_sid,h=l.broker_info,m=l.user_layer;o.push({report_url:d,source:f,ad_sid:g,ad_type:3,id:"",skuid:c,page:r+1,index:3*i+(s+1),broker_info:h,pps:u,ptag:"7418.16.37",recpos:"5711",skus:t.data.skuId,user_layer:m,ext:l}),e.needReport=!1}}),o.length>0&&s.default.pinLikeExposure&&s.default.pinLikeExposure(o)});h.push(o)})})}else{var d=this.createIntersectionObserver({thresholds:[1],observeAll:!0});d.relativeToViewport({top:-42,bottom:-1*u}).observe(".detail-guess__swiper-item",function(e){var r=e.intersectionRatio,i=t.data.guessYouLike.list||[],n=t.data.guessYouLike.current;if(i.length&&1===r){var a=[],u=[];if(((Array.isArray(i[n][0])?i[n].reduce(function(e,t){return e.concat(t)}):i[n])||[]).forEach(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=arguments[1];if(e.needReport){var i=e.ext,s=void 0===i?{}:i,o=e.pps,c=e.sku,d=s.expose_url,p=s.rp,l=void 0===p?{}:p,f=l.source,h=l.ad_sid,m=l.broker_info,v=l.user_layer;u.push({source:f,sid:l.sid,skuid:l.skuid,page:n+1,index:r,broker_info:m,main_sku:t.data.skuId}),a.push({report_url:d,source:f,ad_sid:h,ad_type:3,id:"",skuid:c,page:n+1,index:r+1,broker_info:m,pps:o,ptag:"139025.2.1",recpos:g,skus:t.data.skuId,user_layer:v,ext:l}),e.needReport=!1}}),u.length>0){(0,f.handleGoldRepData)([t.properties.abTest&&t.properties.abTest.conciseStyle]);console.log("猜你喜欢曝光上报"),o.ZwReport.exposure({pageId:l.PAGEID,eid:l.EXP_GUESS_YOU_LIKE,eparam:u})}a.length>0&&s.default.pinLikeExposure&&s.default.pinLikeExposure(a)}}),h.push({disconnect:function(){d&&("function"==typeof d.disconnect&&d.disconnect(),d=null)}})}}},getUsedWareRecommend:function(e){var t={skuId:e,count:12};return(0,u.usedWareRecommend)(t).then(function(e){if(200==e.code&&e.data){var t=e.data.listSkuRelation||[];return t.map(function(e){e.mainImgPath=(0,p.getImg)(e.mainImgPath,230),e.showPrice=(""+parseFloat(e.price).toFixed(2)).split("."),e.showPriceJx=parseFloat(e.price)}),t=t.length<10?[]:(0,c.chunk)(t,6)}return[]}).catch(function(){return[]})},queryShowNewGuess:function(e){return(0,u.getPpmsData)("guessGray").then(function(t){t=t||[];for(var r=0;r<t.length;r++){var i=t[r];if((i.cid1s||i.cid2s||i.cid3s)&&(~i.cid1s.indexOf("|"+e[0]+"|")||~i.cid2s.indexOf("|"+e[1]+"|")||~i.cid3s.indexOf("|"+e[2]+"|")))return n.getGray(i.gray)}return!1}).catch(function(){return Promise.resolve(!1)})},getGuessYouLikeData:function(){var e=this,t=this.data,r=t.skuId,i=t.category,o=void 0===i?[]:i,a=(t.isZiying,t.isPingouXcx),l=!!this._isNewStyle,f="",h=l?45:30,m={recpos:f=this.data._isPinyoulike?"5711":g=this.properties.recIds&&this.properties.recIds.guessLikeRecId||("qq"==getApp().appType?this.data.isZiying?"20250":"20251":this.data.isZiying?"10250":"10251"),func:"item_rec",param:encodeURIComponent(JSON.stringify({sku:r,c1:o[0],c2:o[1],c3:o[2],pagenum:1,pagecount:h}))};return(0,u.guessYouLikeNew)(m).then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("0"==t.errcode&&s.default.addPtagExposure("138264.1.3"),n.getProp(t,"data.feeds.content.length")>0){var r=l?"3":"1",i=t.data.feeds.content.map(function(e){var t=e.ext,r=void 0===t?{}:t,i=r.icon,s=void 0===i?[]:i;return e.sku=e.id,e.skuName=e.name,e.price=(0,d.round)(e.price||0,2).toFixed(2),e.showPrice=e.price>0?e.price.split("."):["暂无定价"],e.showPriceJx=parseFloat(e.price),e.isPingou=!0,e.img=(0,p.getImg)(e.imgbase,230),e.source=r.source,e.needReport=!0,e.afterDiscount=s.find(function(e){return"179"===e.id}),e.jdPrice=(0,d.round)(e.jdPrice||0,2).toFixed(2),e});i.length<=3&&(r=l?"4":"2");var o=(0,c.chunk)((0,c.chunk)(i,3),l?3:2);return!a&&e.properties.fData&&e.properties.fData.link&&e.setData({showMore:n.getProp(t,"data.feeds.content.length")>=h}),{list:o,style:r,impr:n.getProp(t,"data.feeds.impr")}}return{}}).catch(function(e){var t=e.code,r=e.message;Promise.reject({code:t,message:r})})},swiperGuessYouLike:function(e){var r=e.detail.current;if(this.setData({"guessYouLike.current":r}),this._guessLoadedImgs.length>r&&!this._guessLoadedImgs[r]){var i=this.data.guessYouLike.list[r];i.forEach(function(e){e.forEach(function(e){e.imgurl=e.img})}),this.setData(t({},"guessYouLike.list["+r+"]",i)),this._guessLoadedImgs[r]=!0}},swiperUsedGoods:function(e){var t=e.detail.current;this.setData({"usedGoods.current":t})},guessYouLikeGotoDetail:function(e){s.default.setChangeRef(!0);var t=e.currentTarget.dataset,r=t.sku,i=t.price,u=t.name,c=t.cover,d=t.pps,p=t.i,g=t.idx,h=t.index,m=t.isPingou,v=this.data.guessYouLike.list,k=v[p]&&v[p][g]&&v[p][g][h]||{},_=6*p+3*g+h,y={sku:r,price:i,name:u,cover:c};if(this.data._isPinyoulike){var b=k.ext,I=void 0===b?{}:b,x=k.pps,E=I.rp,L=void 0===E?{}:E,P=I.click_url,w=L.source,D=L.ad_sid,S=L.broker_info,O=L.user_layer;s.default.pinLikeClick&&s.default.pinLikeClick([{report_url:P,source:w,ad_sid:D,ad_type:3,id:"",skuid:r,page:p+1,index:3*g+(h+1),broker_info:S,pps:x,recpos:"5711",skus:this.data.skuId,user_layer:O,ext:L}])}else{y.pps=d,this.report(k,{action:1,index:_});var R=k.ext,G=(void 0===R?{}:R).rp,T=void 0===G?{}:G,j=T.source,Y=T.sid,A=T.broker_info,C=T.skuid;console.log("猜你喜欢点击上报");var U=(0,f.handleGoldRepData)([this.properties.abTest&&this.properties.abTest.conciseStyle]);o.goldReport.click({pageId:l.PAGEID,eid:l.CLICK_GUESS_YOU_LIKE,eparam:{source:j,sid:Y,skuid:C,page:p+1,index:3*g+h,broker_info:A,main_sku:this.data.skuId}},U)}m&&(y.ptag="138264.1.2"),n.reporter.reportClick(a.CLICK_GUESS_YOU_LIKE_FLOOR),"1"==(this.data.querys||{}).bbtf&&(y.bbtf=1),this.$gotoItem(y,{isPingou:m})},gotoDetailUsedGoods:function(e){var t=e.currentTarget.dataset,r=t.sku,i=t.price,s=t.name,o=t.cover;n.reporter.reportClick(a.USED_GOODS_CLICK);var u={sku:r,price:i,name:s,cover:o};"1"==(this.data.querys||{}).bbtf&&(u.bbtf=1),this.$gotoItem(u)},guessYouLikeloadMore:function(){s.default.setChangeRef(!0),n.reporter.reportClick(a.CLICK_GUESS_YOU_LIKE_MORE);var e=(0,f.handleGoldRepData)([this.properties.abTest&&this.properties.abTest.conciseStyle]);o.goldReport.click({pageId:l.PAGEID,eid:l.CLICK_GUESS_YOU_LIKE_MORE,eparam:{main_sku:this.data.skuId}},e);var t=this.properties.fData&&this.properties.fData.link;n.gotoUrl(this,{url:t})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/guess-you-like/guess-you-like.js'});require("pages/item/components/guess-you-like/guess-you-like.js");$gwx25_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_12 || [];
function gz$gwx25_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showOfflineStore']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_12=true;
var x=['./pages/item/components/offline-store/offline-store.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_12_1()
var cWO=_v()
_(r,cWO)
if(_oz(z,0,e,s,gg)){cWO.wxVkey=1
}
cWO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/offline-store/offline-store.wxml'] = [$gwx25_XC_12, './pages/item/components/offline-store/offline-store.wxml'];else __wxAppCode__['pages/item/components/offline-store/offline-store.wxml'] = $gwx25_XC_12( './pages/item/components/offline-store/offline-store.wxml' );
	;__wxRoute = "pages/item/components/offline-store/offline-store";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/offline-store/offline-store.js";define("pages/item/components/offline-store/offline-store.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),r=require("../../common/js/util/util.js"),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r]);return e.default=t,e}(require("../../common/constants/ptag-constants")),i=require("../../common/js/model/base-model.js");new t.JDComponent({properties:{skinStyle:String,skin:{type:Object,value:{}},skuId:String,venderId:String,spAttr:{type:Object,value:{}},skumark:Number},behaviors:[],data:{showOfflineStore:!1,storeInfo:{}},observers:{skuId:function(t,e){this.updateOfflineStore(t,e)}},methods:{gotoStoreList:function(t){var e=t.currentTarget.dataset.url;r.reporter.reportClick(o.STORE_INFO_CLICK),(0,r.gotoUrl)(this,{url:e,omitH5Params:!0})},updateOfflineStore:function(t,e){e&&t==e||!t||this.getLocation()},initOfflineStore:function(){var t=this,e=this.data,r=e.venderId;return e.skuId&&r?void this.getStoreInfo().then(function(e){t.handleOfflineStoreData(e)}).catch(function(){t.setData({showOfflineStore:!1}),t.triggerEvent("onShowAsyncFloor",!1)}):(this.setData({showOfflineStore:!1}),void this.triggerEvent("onShowAsyncFloor",!1))},getLocation:function(){var t=this;this.data&&this.data.longitude&&this.data.latitude?this.initOfflineStore():e.default.getLocation({type:"gcj02",success:function(e){var r=e.longitude,o=void 0===r?"":r,i=e.latitude,s=void 0===i?"":i;t.setData({longitude:o,latitude:s},function(){t.initOfflineStore()})},fail:function(e){t.initOfflineStore()}})},getStoreInfo:function(){var t=this.data,e=t.skuId,r=t.venderId,o=t.spAttr,s=void 0===o?{}:o,n=t.skumark,a=void 0===n?0:n,d=t.longitude,u=t.latitude;return r&&s&&d?(0,i.commonRequest)({api:"storeInfo",param:{venid:r,tssp:s.tssp||"",fdms:s.fdms||"",longitude:d,latitude:u,skumark:a}}).then(function(t){if(0==t.errcode&&t.result){if(0==t.errcode&&t.result){var o=t.result,i=o.name,n=o.fullAddress,f=o.distance;return{storeName:i,storeAddress:n,storeDistance:void 0===f?0:f,moreUrl:"https://md-mobile.jd.com/storefromwxmobileqq/storeinfolistview?skuId="+e+"&venderId="+r+"&lng="+d+"&lat="+u+"&firstAddress=&secondAddress=&thirdAddress=&tssp="+(s.tssp||"")+"&fdms="+(s.fdms||"")+"&skumark="+a}}return Promise.reject()}return Promise.reject()}).catch(function(){return Promise.reject()}):Promise.reject()},handleOfflineStoreData:function(t){var e=t.storeName,i=void 0===e?"":e,s=t.storeAddress,n=void 0===s?"":s,a=t.storeDistance,d=void 0===a?0:a,u=t.moreUrl,f=void 0===u?"":u,l="";if(!i||!n||!d)return this.setData({showOfflineStore:!1}),void this.triggerEvent("onShowAsyncFloor",!1);if(d>1e3){var c=(1*d/1e3).toFixed(1);l=(c=c>999?"999+":c)+"km"}else d>0&&(l=d+"m");r.reporter.reportExposure(o.STORE_INFO_EXP),this.setData({title:"线下门店",showOfflineStore:!0,storeInfo:{name:i,address:n,distance:l},moreUrl:f}),this.triggerEvent("onShowAsyncFloor",!0)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/offline-store/offline-store.js'});require("pages/item/components/offline-store/offline-store.js");$gwx25_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_13 || [];
function gz$gwx25_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDaodianInfo']])
Z([3,'recommend-daojia__detail'])
Z([[2,'!'],[[12],[[7],[3,'isBadPrice']],[[5],[[7],[3,'skuPrice']]]]])
Z([3,'recommend-daojia__info'])
Z([[2,'&&'],[[7],[3,'deliverTips']],[[6],[[7],[3,'deliverTips']],[3,'strDetail']]])
Z([3,'tag'])
Z([[7],[3,'listTags']])
Z([[7],[3,'index']])
Z([[7],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_13=true;
var x=['./pages/item/components/recommend-daojia/recommend-daojia.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_13_1()
var lYO=_v()
_(r,lYO)
if(_oz(z,0,e,s,gg)){lYO.wxVkey=1
var aZO=_n('view')
_rz(z,aZO,'class',1,e,s,gg)
var t1O=_v()
_(aZO,t1O)
if(_oz(z,2,e,s,gg)){t1O.wxVkey=1
}
var e2O=_n('view')
_rz(z,e2O,'class',3,e,s,gg)
var b3O=_v()
_(e2O,b3O)
if(_oz(z,4,e,s,gg)){b3O.wxVkey=1
}
var o4O=_v()
_(e2O,o4O)
var x5O=function(f7O,o6O,c8O,gg){
var o0O=_v()
_(c8O,o0O)
if(_oz(z,8,f7O,o6O,gg)){o0O.wxVkey=1
}
o0O.wxXCkey=1
return c8O
}
o4O.wxXCkey=2
_2z(z,6,x5O,e,s,gg,o4O,'tag','index','{{ index }}')
b3O.wxXCkey=1
_(aZO,e2O)
t1O.wxXCkey=1
_(lYO,aZO)
}
lYO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/recommend-daojia/recommend-daojia.wxml'] = [$gwx25_XC_13, './pages/item/components/recommend-daojia/recommend-daojia.wxml'];else __wxAppCode__['pages/item/components/recommend-daojia/recommend-daojia.wxml'] = $gwx25_XC_13( './pages/item/components/recommend-daojia/recommend-daojia.wxml' );
	;__wxRoute = "pages/item/components/recommend-daojia/recommend-daojia";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/recommend-daojia/recommend-daojia.js";define("pages/item/components/recommend-daojia/recommend-daojia.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component.js"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../common/wxcontext")),o=require("../../../../common/fe_helper.js"),i=require("../../common/js/util/util"),r=require("../../common/js/model/base-model");new e.JDComponent({properties:{skinStyle:String,upc:String},data:{showDaodianInfo:!1,deliverTips:{},tags:[],deliverTimeDesc:"",deliverDistance:"",skuImg:"",skuPrice:"",skuPath:"",storeRecommendWords:"",storeName:""},lifetimes:{attached:function(){var e=this,t=this.data.upc;(0,r.getRecommendDaojiaSku)(t).then(function(t){var i=t||{},r=i.tags,s=void 0===r?[]:r,a=i.deliverTip,n=void 0===a?{}:a,m=i.deliverTimeDesc,c=i.imgUrl,d=i.path,l=i.price,u=i.recommendWords,h=i.storeName,v=t.distance;if(!(t&&c&&l&&h&&v&&m&&d))return Promise.reject(!1);var f=v.match(/\d+\.*\d*/),g=v.match(/千米|米/);if(!(f&&f[0]&&g&&g[0]))return Promise.reject(!1);var p=parseFloat(f[0]).toFixed(1);v=(p=p<.1?.1:p)+("千米"==g[0]?"km":"m"),e.setData({showDaodianInfo:!0,deliverTips:n,tags:s.slice(0,3),deliverTimeDesc:m,deliverDistance:v,skuImg:(0,o.getImg)(c,120),skuPrice:l,skuPath:d,storeRecommendWords:u||"同款商品周边配送更快的优质门店",storeName:h}),e.triggerEvent("onShowAsyncFloor",!0)}).catch(function(){e.setData({showDaodianInfo:!1}),e.triggerEvent("onShowAsyncFloor",!1)})}},methods:{gotoDetail:function(){(0,i.gotoUrl)(this,{url:this.data.skuPath,params:{omitH5Params:!0}})},showTimeTips:function(){var e=this.data.deliverTips,o=e.strTitle,i=void 0===o?"预计送达时间说明":o,r=e.strDetail,s=void 0===r?"":r;t.default.showModal({title:i,content:s,align:"left",showCancel:!1,confirmText:"我知道了",confirmColor:"#E93B3D"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/recommend-daojia/recommend-daojia.js'});require("pages/item/components/recommend-daojia/recommend-daojia.js");$gwx25_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_14 || [];
function gz$gwx25_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_14=true;
var x=['./pages/item/components/return-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/return-app/index.wxml'] = [$gwx25_XC_14, './pages/item/components/return-app/index.wxml'];else __wxAppCode__['pages/item/components/return-app/index.wxml'] = $gwx25_XC_14( './pages/item/components/return-app/index.wxml' );
	;__wxRoute = "pages/item/components/return-app/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/return-app/index.js";define("pages/item/components/return-app/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../../../bases/component.js"),n=t(require("../../../../common/wxcontext")),i=require("../../../../common/biz"),r=t(require("../../../../api/Ptag/report_manager_wqvue")),o=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var n in t)Object.prototype.hasOwnProperty.call(t,n)&&(e[n]=t[n]);return e.default=t,e}(require("../../../../common/toast/toast.js")),a=require("../../../../common/utils.js"),u=getApp(),p={EXP_RETURN_BTN:"138992.1.1",CLICK_RETURN_BTN:"138992.1.2",EXP_RETURN_SUCCESS:"138992.1.3",EXP_RETURN_FAIL:"138992.1.4"},s="";new e.JDComponent({data:{hidden:!0,tip:"",icon:""},properties:{appidTipObj:{type:Object},bottom:{type:String,value:"220rpx"},iconTop:{type:String,value:"631rpx"},source:{type:String,value:"unknow"},showInJdXcx:{type:Boolean,value:!0},showInJxXcx:{type:Boolean,value:!1}},attached:function(){this.init=(0,a.throttle)(this.init,300),this.init()},pageLifetimes:{hide:function(){this.setData({hidden:!0})},show:function(){this.init()}},methods:{init:function(){var t=this,e=u.scene,i=u.referrerInfo,o=void 0===i?{}:i,a=this.data,c=a.showInJdXcx,d=a.showInJxXcx,h=a.source,f="2"==n.default.JD.cookie.get("wxapp_type");return s=o.appId,1069==e&&(!(f&&!d||!f&&!c)&&void this.getPPMSConfig().then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e[s]&&e[s].text&&(t.setData({tip:e[s].text,icon:e[s].icon,hidden:!1}),t.triggerEvent("returnAppBtnShow"),r.default.addPtagExposure(p.EXP_RETURN_BTN,{source:h,appId:s}))}))},returnAppReport:function(t){var e=this.data.source;r.default.addPtag(p.CLICK_RETURN_BTN,{source:e,appId:s}),this.triggerEvent("returnAppBtnClick",t)},returnAppFail:function(t){var e=this.data,n=e.source,i=e.tip;o.show({content:"请前往应用市场或 APP STORE 下载或打开"+i+"APP"}),r.default.addPtagExposure(p.EXP_RETURN_FAIL,{source:n,appId:s}),this.setData({hidden:!0}),this.triggerEvent("returnAppFail",t)},returnAppSuccess:function(t){var e=this.data.source;r.default.addPtagExposure(p.EXP_RETURN_SUCCESS,{source:e,appId:s}),this.setData({hidden:!0}),this.triggerEvent("returnAppSuccess",t)},getPPMSConfig:function(){var t=this.data.appidTipObj;return new Promise(function(e,n){return t?e(t):(0,i.getPPMS)(37332,{expire:"3m"}).then(function(){var t={};(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(e){t[e.appId]={text:e.text,icon:e.icon}}),e(t)}).catch(function(t){e({})})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/return-app/index.js'});require("pages/item/components/return-app/index.js");$gwx25_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_15 || [];
function gz$gwx25_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_15=true;
var x=['./pages/item/components/return-wxapp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/return-wxapp/index.wxml'] = [$gwx25_XC_15, './pages/item/components/return-wxapp/index.wxml'];else __wxAppCode__['pages/item/components/return-wxapp/index.wxml'] = $gwx25_XC_15( './pages/item/components/return-wxapp/index.wxml' );
	;__wxRoute = "pages/item/components/return-wxapp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/return-wxapp/index.js";define("pages/item/components/return-wxapp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../../../bases/component.js"),n=t(require("../../../../common/wxcontext")),i=require("../../../../common/biz"),a=t(require("../../../../api/Ptag/report_manager_wqvue")),r=getApp(),o={EXP_RETURN_BTN:"138957.1.1",CLICK_RETURN_BTN:"138957.1.2",EXP_RETURN_SUCCESS:"138957.1.3",EXP_RETURN_FAIL:"138957.1.4"};new e.JDComponent({data:{hidden:!0,tip:""},properties:{appidTipObj:{type:Object},bottom:{type:String,value:"220rpx"},source:{type:String,value:"unknow"},showInJdXcx:{type:Boolean,value:!0},showInJxXcx:{type:Boolean,value:!1}},attached:function(){this.init()},pageLifetimes:{hide:function(){this.setData({hidden:!0})},show:function(){this.init()}},methods:{init:function(){var t=this,e=r.scene,i=r.referrerInfo,u=(void 0===i?{}:i).appId,c=this.data,p=c.showInJdXcx,s=c.showInJxXcx,d=c.source,f="2"==n.default.JD.cookie.get("wxapp_type");return!(1037!=e||!n.default.navigateBackMiniProgram)&&(!(f&&!s||!f&&!p)&&void this.getPPMSConfig().then(function(e){e[u]&&(t.setData({tip:e[u],hidden:!1}),t.triggerEvent("returnWxappBtnShow"),a.default.addPtagExposure(o.EXP_RETURN_BTN,{source:d}))}))},returnWxapp:function(t){var e=this,i=this.data.source;n.default.navigateBackMiniProgram({extraData:{},success:function(t){e.triggerEvent("returnWxappSuccess",t),a.default.addPtagExposure(o.EXP_RETURN_SUCCESS,{source:i})},fail:function(t){e.triggerEvent("returnWxappFail",t),a.default.addPtagExposure(o.EXP_RETURN_FAIL,{source:i})},complete:function(){e.setData({hidden:!0})}}),this.triggerEvent("returnWxappBtnClick",t),a.default.addPtag(o.CLICK_RETURN_BTN,{source:i})},getPPMSConfig:function(){var t=this.data.appidTipObj;return new Promise(function(e,n){return t?e(t):(0,i.getPPMS)(37188,{expire:"3m"}).then(function(){var t={};(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).forEach(function(e){t[e.appId]=e.text}),e(t)}).catch(function(t){e({})})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/return-wxapp/index.js'});require("pages/item/components/return-wxapp/index.js");$gwx25_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_16 || [];
function gz$gwx25_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skinStyle']])
Z([[6],[[6],[[7],[3,'floorData']],[3,'video']],[3,'length']])
Z([[7],[3,'showVideo']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_16=true;
var x=['./pages/item/components/trace-video/trace-video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_16_1()
var aDP=_n('view')
_rz(z,aDP,'class',0,e,s,gg)
var tEP=_v()
_(aDP,tEP)
if(_oz(z,1,e,s,gg)){tEP.wxVkey=1
}
var eFP=_v()
_(aDP,eFP)
if(_oz(z,2,e,s,gg)){eFP.wxVkey=1
}
tEP.wxXCkey=1
eFP.wxXCkey=1
_(r,aDP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/trace-video/trace-video.wxml'] = [$gwx25_XC_16, './pages/item/components/trace-video/trace-video.wxml'];else __wxAppCode__['pages/item/components/trace-video/trace-video.wxml'] = $gwx25_XC_16( './pages/item/components/trace-video/trace-video.wxml' );
	;__wxRoute = "pages/item/components/trace-video/trace-video";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/trace-video/trace-video.js";define("pages/item/components/trace-video/trace-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component.js").JDComponent)({options:{pureDataPattern:/^_/},properties:{skinStyle:String,skin:{type:Object,value:{}},floorData:Object},data:{_firstPlay:!0,showVideo:!1,url:""},methods:{onGotoCinema:function(t){var e=t&&t.currentTarget.dataset,r=e.url,o=e.type;r&&(!("wifi"==(getApp()||{}).networkType)&&this.data._firstPlay&&(this.setData({_firstPlay:!1}),this.triggerEvent("onShowVideoToast")),this.setData({showVideo:o,url:r}))},back:function(){this.setData({showVideo:!1})},liveError:function(t){console.error("live-player error:",t.detail.errMsg)}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/trace-video/trace-video.js'});require("pages/item/components/trace-video/trace-video.js");$gwx25_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_17 || [];
function gz$gwx25_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrapper'])
Z([[2,'?:'],[[6],[[7],[3,'flags']],[3,'showSkeletonScreen']],[1,'display:none;'],[1,'']])
Z([3,'item_detail'])
Z([3,'part_main'])
Z([a,[[2,'?:'],[[2,'!='],[[7],[3,'scrollTop']],[1,'0px']],[[2,'+'],[[2,'+'],[1,'top:'],[[7],[3,'scrollTop']]],[1,';']],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!='],[[7],[3,'cpart']],[1,'main']],[[2,'!'],[[7],[3,'cpartChanging']]]],[1,'display: none;'],[1,'']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'skinStyle']]],[[7],[3,'isNotchScreen']]])
Z([[7],[3,'floorsLayout']])
Z([3,'fId'])
Z([[12],[[7],[3,'setFloorClass']],[[5],[[5],[[5],[[6],[[7],[3,'item']],[3,'fStyle']]],[[6],[[7],[3,'item']],[3,'fId']]],[[7],[3,'wxappType']]]])
Z([[6],[[7],[3,'asyncFloors']],[[6],[[7],[3,'item']],[3,'fId']]])
Z([[6],[[7],[3,'item']],[3,'fId']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fMainImage']],[[6],[[7],[3,'floorsData']],[3,'fMainImage']]])
Z([[6],[[6],[[7],[3,'domainData']],[3,'abTest']],[3,'autostart']])
Z([[6],[[6],[[7],[3,'domainData']],[3,'abTest']],[3,'newButton']])
Z([3,'onChangeCpart'])
Z([3,'onJxLiveClose'])
Z([3,'onLiveClose'])
Z([3,'onShowVideoToast'])
Z([3,'onUpdateVideoStatus'])
Z([[6],[[6],[[6],[[7],[3,'domainData']],[3,'productComments']],[3,'productCommentSummary']],[3,'CommentCountStr']])
Z([[6],[[6],[[7],[3,'domainData']],[3,'productComments']],[3,'hotCommentTagStatistics']])
Z([[7],[3,'defaultImg']])
Z([[6],[[7],[3,'commonVideo']],[3,'show']])
Z([[7],[3,'isLowM']])
Z([[7],[3,'isNotchScreen']])
Z([[7],[3,'isSupportNav']])
Z([[6],[[7],[3,'flags']],[3,'keepSameLiveVideo']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'flags']],[3,'keepSameLiveVideo']]],[[6],[[7],[3,'commonVideo']],[3,'show']]])
Z([[6],[[7],[3,'floorsData']],[3,'fMainImage']])
Z([[7],[3,'navHeight']])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'flags']],[3,'showAppFlag']],[[6],[[7],[3,'flags']],[3,'showPingouBtnFlag']]],[[2,'+'],[[2,'+'],[[7],[3,'itemNavBaseTop']],[1,80]],[1,'rpx']],[1,'250rpx']])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'flags']],[3,'showAppFlag']],[[6],[[7],[3,'flags']],[3,'showPingouBtnFlag']]],[[2,'+'],[[2,'+'],[[7],[3,'itemNavBaseTop']],[1,80]],[1,'rpx']],[1,'178rpx']])
Z([[6],[[7],[3,'flags']],[3,'scrollUnderMainImgFlag']])
Z([[6],[[7],[3,'skeletonScreenData']],[3,'cover']])
Z([[7],[3,'skinStyle']])
Z([[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'skuId']])
Z([[7],[3,'statusBarHeight']])
Z([[6],[[6],[[6],[[7],[3,'floorsData']],[3,'fMainImage']],[3,'masterVideo']],[3,'videoId']])
Z([[6],[[7],[3,'domainData']],[3,'wareImage']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fClothesColor']],[[6],[[7],[3,'floorsData']],[3,'fClothesColor']]])
Z([[6],[[6],[[7],[3,'floorsData']],[3,'fClothesColor']],[3,'clothesColor']])
Z([3,'sku'])
Z([[6],[[7],[3,'item']],[3,'sku']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fCentral']],[[2,'!'],[[6],[[6],[[7],[3,'domainData']],[3,'property']],[3,'centralDemotion']]]])
Z([3,'onLittleHornDisplay'])
Z([[7],[3,'littleHornData']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fJdBanner']],[[6],[[7],[3,'floorsData']],[3,'fJdBanner']]])
Z([[7],[3,'afterDiscount']])
Z([[6],[[6],[[7],[3,'domainData']],[3,'jdInfo']],[3,'jdBanner']])
Z([3,'onCountDownOver'])
Z([3,'onShowLayer'])
Z([3,'onShowGwfxTips'])
Z([3,'onShowModalTip'])
Z([3,'onShowPriceInfo'])
Z([3,'discount'])
Z([[7],[3,'domainData']])
Z([[6],[[7],[3,'domainExt']],[3,'price_earnest']])
Z([[6],[[6],[[7],[3,'domainData']],[3,'jdInfo']],[3,'fanxian']])
Z([[6],[[7],[3,'jxSpecPrice']],[3,'newerPrice']])
Z([[6],[[7],[3,'domainData']],[3,'priceInfo']])
Z([[6],[[7],[3,'domainData']],[3,'priceLabel']])
Z(z[34])
Z([[7],[3,'wxappType']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fLocCurrency']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fSpecialActivity']],[[6],[[6],[[7],[3,'floorsData']],[3,'fSpecialActivity']],[3,'iconUrl']]],[[6],[[6],[[7],[3,'floorsData']],[3,'fSpecialActivity']],[3,'content']]],[[6],[[6],[[7],[3,'floorsData']],[3,'fSpecialActivity']],[3,'toUrl']]])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fFreight']],[[6],[[7],[3,'floorsData']],[3,'fFreight']]],[[6],[[6],[[7],[3,'floorsData']],[3,'fFreight']],[3,'desc']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fTax']],[[6],[[7],[3,'floorsData']],[3,'fTax']]])
Z([3,'flex_c common_content_text group-panel--global-content'])
Z([[6],[[6],[[7],[3,'floorsData']],[3,'fTax']],[3,'nationImgUrl']])
Z([[6],[[6],[[7],[3,'floorsData']],[3,'fTax']],[3,'taxDetail']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fLocShopSelect']])
Z([3,'onChooseShop'])
Z([3,'common_margin_left common_padding_column flex_col'])
Z([[6],[[7],[3,'shopDetail']],[3,'address']])
Z([[6],[[7],[3,'shopDetail']],[3,'id']])
Z([[6],[[7],[3,'shopDetail']],[3,'locationid']])
Z([3,'loc'])
Z([3,'flex_c detail-shop__content'])
Z(z[74])
Z([3,'detail-shop__detail'])
Z([[6],[[7],[3,'shopDetail']],[3,'addr']])
Z([[6],[[7],[3,'shopDetail']],[3,'phone']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fLdp']],[[6],[[7],[3,'floorsData']],[3,'fLdp']]])
Z([3,'flex_c ldp_service_right'])
Z([[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'isPop']])
Z([[6],[[6],[[7],[3,'floorsData']],[3,'fLdp']],[3,'ldps']])
Z([3,'name'])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'charge']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fSensitiveWaring']],[[6],[[7],[3,'floorsData']],[3,'fSensitiveWaring']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fDaoJia']],[[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'upc']]])
Z([3,'onShowAsyncFloor'])
Z(z[10])
Z([[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'upc']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fTraceVideo']],[[6],[[7],[3,'floorsData']],[3,'fTraceVideo']]])
Z(z[17])
Z([[6],[[7],[3,'floorsData']],[3,'fTraceVideo']])
Z([[6],[[7],[3,'domainData']],[3,'skin']])
Z(z[34])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fOfflineStore']])
Z(z[91])
Z(z[10])
Z(z[97])
Z(z[34])
Z(z[35])
Z([[2,'&&'],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'skuMark']]])
Z([[6],[[7],[3,'domainData']],[3,'spattr']])
Z([[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'venderId']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fSupplyCentral']],[[2,'!'],[[6],[[6],[[7],[3,'domainData']],[3,'property']],[3,'supplyCentralDemotion']]]],[[7],[3,'littleHorn2']]])
Z([[7],[3,'little2']])
Z([3,'onLittleHornDisplay2'])
Z([[7],[3,'littleHornSupplyData']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fBusinessEntry']],[[6],[[7],[3,'floorsData']],[3,'fBusinessEntry']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fReclike']],[[6],[[7],[3,'floorsData']],[3,'fReclike']]],[[7],[3,'lazyLoadThirdScreenFlag']]],[[2,'!='],[[7],[3,'prstate']],[1,1]]])
Z(z[91])
Z([[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'category']])
Z(z[10])
Z([[7],[3,'guessYouLikeData']])
Z([[2,'!='],[[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'isPop']],[1,1]])
Z([[6],[[6],[[7],[3,'domainData']],[3,'priceInfo']],[3,'jdPrice']])
Z([[6],[[7],[3,'domainData']],[3,'property']])
Z(z[97])
Z(z[34])
Z(z[35])
Z(z[107])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'fId']],[1,'fRecommend']],[[7],[3,'lazyLoadThirdScreenFlag']]],[[2,'!='],[[7],[3,'prstate']],[1,1]]])
Z([3,'look'])
Z(z[34])
Z([3,'look-recommend'])
Z([[7],[3,'lookData']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'skinStyle']]],[[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'venderId']]],[[2,'!='],[[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'venderId']],[1,'0']]])
Z([[7],[3,'commentRid']])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'domainData']],[3,'skuInfo']],[3,'category']],[1,0]],[1,'1713']])
Z(z[29])
Z([[6],[[7],[3,'layer']],[3,'comment']])
Z(z[34])
Z([[7],[3,'skuId']])
Z([[2,'?:'],[[2,'!='],[[7],[3,'cpart']],[1,'comment']],[1,'display:none;'],[1,'']])
Z([[7],[3,'isLoading']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[7],[3,'loginLayerData']])
Z([[7],[3,'subsGuider']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_17=true;
var x=['./pages/item/detail/detail.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_17_1()
var oHP=_n('view')
_rz(z,oHP,'class',0,e,s,gg)
var xIP=e_[x[0]].i
var fKP=_n('view')
_rz(z,fKP,'style',1,e,s,gg)
var cLP=_mz(z,'view',['class',2,'id',1,'style',2],[],e,s,gg)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,5,e,s,gg)){hMP.wxVkey=1
}
var oNP=_v()
_(cLP,oNP)
var cOP=function(lQP,oPP,aRP,gg){
var eTP=_mz(z,'view',['class',8,'hidden',1,'id',2],[],lQP,oPP,gg)
var bUP=_v()
_(eTP,bUP)
if(_oz(z,11,lQP,oPP,gg)){bUP.wxVkey=1
var fCQ=_mz(z,'focus-slide',['abTest',12,'abTestTwo',1,'bind:onChangeCpart',2,'bind:onJxLiveClose',3,'bind:onLiveClose',4,'bind:onShowVideoToast',5,'bind:onUpdateVideoStatus',6,'commentCountStr',7,'commentTags',8,'defaultImg',9,'hideMainVideo',10,'isLowM',11,'isNotchScreen',12,'isSupportNav',13,'keepSameLiveVideo',14,'liveVideoMuted',15,'mainImageInfo',16,'navHeight',17,'onlineVideoTop',18,'rightUpTagTop',19,'scrollUnderMainImg',20,'skeletonScreenImage',21,'skinStyle',22,'skuId',23,'statusBarHeight',24,'videoId',25,'wareImages',26],[],lQP,oPP,gg)
_(bUP,fCQ)
}
var oVP=_v()
_(eTP,oVP)
if(_oz(z,39,lQP,oPP,gg)){oVP.wxVkey=1
var cDQ=_v()
_(oVP,cDQ)
var hEQ=function(cGQ,oFQ,oHQ,gg){
var aJQ=_v()
_(oHQ,aJQ)
if(_oz(z,42,cGQ,oFQ,gg)){aJQ.wxVkey=1
}
aJQ.wxXCkey=1
return oHQ
}
cDQ.wxXCkey=2
_2z(z,40,hEQ,lQP,oPP,gg,cDQ,'item','index','sku')
}
var xWP=_v()
_(eTP,xWP)
if(_oz(z,43,lQP,oPP,gg)){xWP.wxVkey=1
var tKQ=_mz(z,'little-horn',['bindLittleHornDisplay',44,'littleHornData',1],[],lQP,oPP,gg)
_(xWP,tKQ)
}
var oXP=_v()
_(eTP,oXP)
if(_oz(z,46,lQP,oPP,gg)){oXP.wxVkey=1
var eLQ=_mz(z,'banner-atmosphere',['afterDiscount',47,'banner',1,'bind:countDownOver',2,'bind:onShowDiscountLayer',3,'bind:onShowGwfxTips',4,'bind:onShowModalTip',5,'bind:onShowPriceInfo',6,'data-type',7,'domainData',8,'earnestPrice',9,'fanxian',10,'newerPrice',11,'priceInfo',12,'priceLabel',13,'skinStyle',14,'wxappType',15],[],lQP,oPP,gg)
_(oXP,eLQ)
}
var fYP=_v()
_(eTP,fYP)
if(_oz(z,63,lQP,oPP,gg)){fYP.wxVkey=1
}
var cZP=_v()
_(eTP,cZP)
if(_oz(z,64,lQP,oPP,gg)){cZP.wxVkey=1
}
var h1P=_v()
_(eTP,h1P)
if(_oz(z,65,lQP,oPP,gg)){h1P.wxVkey=1
}
var o2P=_v()
_(eTP,o2P)
if(_oz(z,66,lQP,oPP,gg)){o2P.wxVkey=1
var bMQ=_n('view')
_rz(z,bMQ,'class',67,lQP,oPP,gg)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,68,lQP,oPP,gg)){oNQ.wxVkey=1
}
var xOQ=_v()
_(bMQ,xOQ)
if(_oz(z,69,lQP,oPP,gg)){xOQ.wxVkey=1
}
oNQ.wxXCkey=1
xOQ.wxXCkey=1
_(o2P,bMQ)
}
var c3P=_v()
_(eTP,c3P)
if(_oz(z,70,lQP,oPP,gg)){c3P.wxVkey=1
var oPQ=_mz(z,'view',['bindtap',71,'class',1,'data-address',2,'data-id',3,'data-locationid',4,'data-type',5],[],lQP,oPP,gg)
var fQQ=_n('view')
_rz(z,fQQ,'class',77,lQP,oPP,gg)
var cRQ=_v()
_(fQQ,cRQ)
if(_oz(z,78,lQP,oPP,gg)){cRQ.wxVkey=1
var hSQ=_n('view')
_rz(z,hSQ,'class',79,lQP,oPP,gg)
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,80,lQP,oPP,gg)){oTQ.wxVkey=1
}
var cUQ=_v()
_(hSQ,cUQ)
if(_oz(z,81,lQP,oPP,gg)){cUQ.wxVkey=1
}
oTQ.wxXCkey=1
cUQ.wxXCkey=1
_(cRQ,hSQ)
}
else{cRQ.wxVkey=2
}
cRQ.wxXCkey=1
_(oPQ,fQQ)
_(c3P,oPQ)
}
var o4P=_v()
_(eTP,o4P)
if(_oz(z,82,lQP,oPP,gg)){o4P.wxVkey=1
var oVQ=_n('view')
_rz(z,oVQ,'class',83,lQP,oPP,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,84,lQP,oPP,gg)){lWQ.wxVkey=1
}
var aXQ=_v()
_(oVQ,aXQ)
var tYQ=function(b1Q,eZQ,o2Q,gg){
var o4Q=_v()
_(o2Q,o4Q)
if(_oz(z,87,b1Q,eZQ,gg)){o4Q.wxVkey=1
var f5Q=_v()
_(o4Q,f5Q)
if(_oz(z,88,b1Q,eZQ,gg)){f5Q.wxVkey=1
}
f5Q.wxXCkey=1
}
o4Q.wxXCkey=1
return o2Q
}
aXQ.wxXCkey=2
_2z(z,85,tYQ,lQP,oPP,gg,aXQ,'item','index','name')
lWQ.wxXCkey=1
_(o4P,oVQ)
}
var l5P=_v()
_(eTP,l5P)
if(_oz(z,89,lQP,oPP,gg)){l5P.wxVkey=1
}
var a6P=_v()
_(eTP,a6P)
if(_oz(z,90,lQP,oPP,gg)){a6P.wxVkey=1
var c6Q=_mz(z,'recommend-daojia',['bind:onShowAsyncFloor',91,'data-f-id',1,'upc',2],[],lQP,oPP,gg)
_(a6P,c6Q)
}
var t7P=_v()
_(eTP,t7P)
if(_oz(z,94,lQP,oPP,gg)){t7P.wxVkey=1
var h7Q=_mz(z,'trace-video',['bind:onShowVideoToast',95,'floorData',1,'skin',2,'skinStyle',3],[],lQP,oPP,gg)
_(t7P,h7Q)
}
var e8P=_v()
_(eTP,e8P)
if(_oz(z,99,lQP,oPP,gg)){e8P.wxVkey=1
var o8Q=_mz(z,'offline-store',['bind:onShowAsyncFloor',100,'data-f-id',1,'skin',2,'skinStyle',3,'skuId',4,'skumark',5,'spAttr',6,'venderId',7],[],lQP,oPP,gg)
_(e8P,o8Q)
}
var b9P=_v()
_(eTP,b9P)
if(_oz(z,108,lQP,oPP,gg)){b9P.wxVkey=1
var c9Q=_n('view')
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,109,lQP,oPP,gg)){o0Q.wxVkey=1
}
var lAR=_mz(z,'little-horn',['bindLittleHornDisplay',110,'littleHornData',1],[],lQP,oPP,gg)
_(c9Q,lAR)
o0Q.wxXCkey=1
_(b9P,c9Q)
}
var o0P=_v()
_(eTP,o0P)
if(_oz(z,112,lQP,oPP,gg)){o0P.wxVkey=1
}
var xAQ=_v()
_(eTP,xAQ)
if(_oz(z,113,lQP,oPP,gg)){xAQ.wxVkey=1
var aBR=_mz(z,'guess-you-like',['bind:onShowAsyncFloor',114,'category',1,'data-f-id',2,'guessYouLikeObj',3,'isZiying',4,'jdPrice',5,'property',6,'skin',7,'skinStyle',8,'skuId',9,'venderId',10],[],lQP,oPP,gg)
_(xAQ,aBR)
}
var oBQ=_v()
_(eTP,oBQ)
if(_oz(z,125,lQP,oPP,gg)){oBQ.wxVkey=1
var tCR=_n('view')
_rz(z,tCR,'class',126,lQP,oPP,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,127,lQP,oPP,gg)){eDR.wxVkey=1
}
var bER=_mz(z,'recommend',['exClass',128,'extraProps',1],[],lQP,oPP,gg)
var oFR=_v()
_(bER,oFR)
if(_oz(z,130,lQP,oPP,gg)){oFR.wxVkey=1
}
oFR.wxXCkey=1
_(tCR,bER)
eDR.wxXCkey=1
_(oBQ,tCR)
}
bUP.wxXCkey=1
bUP.wxXCkey=3
oVP.wxXCkey=1
xWP.wxXCkey=1
xWP.wxXCkey=3
oXP.wxXCkey=1
oXP.wxXCkey=3
fYP.wxXCkey=1
cZP.wxXCkey=1
h1P.wxXCkey=1
o2P.wxXCkey=1
c3P.wxXCkey=1
o4P.wxXCkey=1
l5P.wxXCkey=1
a6P.wxXCkey=1
a6P.wxXCkey=3
t7P.wxXCkey=1
t7P.wxXCkey=3
e8P.wxXCkey=1
e8P.wxXCkey=3
b9P.wxXCkey=1
b9P.wxXCkey=3
o0P.wxXCkey=1
xAQ.wxXCkey=1
xAQ.wxXCkey=3
oBQ.wxXCkey=1
oBQ.wxXCkey=3
_(aRP,eTP)
return aRP
}
oNP.wxXCkey=4
_2z(z,6,cOP,e,s,gg,oNP,'item','index','fId')
hMP.wxXCkey=1
_(fKP,cLP)
var xGR=_mz(z,'comment-page',['commentRid',131,'initChecked',1,'navHeight',2,'popupLayerObj',3,'skinStyle',4,'skuId',5,'style',6],[],e,s,gg)
_(fKP,xGR)
_(oHP,fKP)
var oJP=_v()
_(oHP,oJP)
if(_oz(z,138,e,s,gg)){oJP.wxVkey=1
}
_ai(xIP,x[1],e_,x[0],340,6)
var oHR=_v()
_(oHP,oHR)
var fIR=_oz(z,140,e,s,gg)
var cJR=_gd(x[0],fIR,e_,d_)
if(cJR){
var hKR=_1z(z,139,e,s,gg) || {}
var cur_globalf=gg.f
oHR.wxXCkey=3
cJR(hKR,hKR,oHR,gg)
gg.f=cur_globalf
}
else _w(fIR,x[0],341,18)
_ai(xIP,x[2],e_,x[0],343,6)
var oLR=_v()
_(oHP,oLR)
var cMR=_oz(z,142,e,s,gg)
var oNR=_gd(x[0],cMR,e_,d_)
if(oNR){
var lOR=_1z(z,141,e,s,gg) || {}
var cur_globalf=gg.f
oLR.wxXCkey=3
oNR(lOR,lOR,oLR,gg)
gg.f=cur_globalf
}
else _w(cMR,x[0],344,18)
var aPR=_n('login-layer')
_rz(z,aPR,'loginLayerData',143,e,s,gg)
_(oHP,aPR)
var tQR=_n('subscribe-guider')
_rz(z,tQR,'props',144,e,s,gg)
_(oHP,tQR)
oJP.wxXCkey=1
xIP.pop()
xIP.pop()
_(r,oHP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/detail/detail.wxml'] = [$gwx25_XC_17, './pages/item/detail/detail.wxml'];else __wxAppCode__['pages/item/detail/detail.wxml'] = $gwx25_XC_17( './pages/item/detail/detail.wxml' );
	;__wxRoute = "pages/item/detail/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/detail/detail.js";define("pages/item/detail/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e){return e&&e.__esModule?e:{default:e}}function o(e){if(Array.isArray(e)){for(var t=0,o=Array(e.length);t<e.length;t++)o[t]=e[t];return o}return Array.from(e)}function a(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}function r(e){var t=e.data.domainData.baitiaoFfk;t&&t.doc&&P.ZwReport.exposure({pageId:T.PAGEID,eid:T.EXP_FENFENKASUBCARDELASTIC,eparam:{mainskuid:e.data.skuId.toString()}})}var i=function(){function e(e,t){var o=[],a=!0,r=!1,i=void 0;try{for(var n,s=e[Symbol.iterator]();!(a=(n=s.next()).done)&&(o.push(n.value),!t||o.length!==t);a=!0);}catch(e){r=!0,i=e}finally{try{!a&&s.return&&s.return()}finally{if(r)throw i}}return o}return function(t,o){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,o);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},s=require("../../../bases/page.js"),u=require("./store.js"),d=t(require("../../../common/wxcontext.js")),c=e(require("../../../config-api.js")),p=e(require("../../../common/fe_helper.js")),l=(require("../../../common/global_config"),e(require("../../../common/localStorage.js"))),h=require("../../../common/navigator.js"),_=e(require("../../../common/toast/toast.js")),g=e(require("../../../common/modal/modal")),f=(e(require("../../../common/recovery/item.js")),e(require("../../../common/user_info"))),m=e(require("../../../common/login/loginv1.js")),v=require("../../../common/utils"),C=(require("../../../common/fe_report/usability.js"),require("../common/constants/ump-helper")),P=(t(require("../common/constants/ump-config")),require("../common/js/util/util.js")),I=e(require("../common/constants/ptag-constants.js")),T=e(require("../common/constants/stream-constants.js")),E=require("../common/js/model/base-model.js"),k=e(require("../common/js/handler/user-info-action.js")),D=e(require("../common/js/handler/action.js")),S=e(require("../common/constants/icon-text.js")),y=require("../common/js/handler/organize"),A=t(require("../common/js/util/track-link")),N=e(require("../../../common/subscribe-guider/helper")),w=t(require("../../../api/Ptag/report_manager_wqvue")),x=e(require("../../../common/cookie-v2/cookie.js")),L=void 0;!function(e){var t=e();new s.JDPage(n({$query:{},_recoveryUrl:"",_hitFirstScreenQuery:!1,_tjTuanInfoCur:{},_gwfxInfo:{},_gobackCertifictionFlag:!1,_drawCouponEv:{},_shareInfoImageUrl:"",_wantuanCardShareImageUrl:"",_cpartScrollTop:0,_baseSkuId:"",_favorablerate:0,_tjTuanBottomObserver:{},_addedServices:{},_backNeedRefresh:!1,_wanTuanHelperTimer:null,_hasGotobindPin:!1,data:n({},t.state)},t.actions,{onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,A.default)(),void this.$goto("/pages/gold/item/pages/detail/index",e,"redirectTo")},onShow:function(){this.data.pageShow||this._onNavigateBack(),this.setData({pageShow:!0,prstate:x.getCookie("prstate")}),this._recoveryUrl||(this._reportPV(),this._init(),this._removeListen(),this._loadListen(),this._checkCertifiction(),this._updateCartNum(),this._checkNeedRefreshPage())},onReady:function(){var e=this;d.default.getSystemInfo({success:function(t){t&&t.windowHeight&&e.setData({windowHeight:t.windowHeight+"px"})}})},onHide:function(){this.setData({pageShow:!1})},onUnload:function(){L=!1,this._removeListen()},onNavigate:function(e){e.page,e.url;var t=e.params;C.umpHelper.pageViewReport(C.umpHelper.pageIds.detailParameterYujiazai,{pageQuery:{params:t},message:"detail:预加载参数"}),console.log("detail:预加载参数",t);var o=(t.sku+"").trim();o&&(L=(0,E.getItemInfo)({sku:o,isInit:!0,urlParams:t,key:t.key}))},onPageScroll:function(e){if("main"==this.data.cpart){!this.data.lazyLoadThirdScreenFlag&&this.setData({lazyLoadThirdScreenFlag:!0});var t=e.scrollTop,o=this.data.navHeight+38,a=this.data.windowWidth.replace(/\D/g,"")||400;this._updateFlags("scrollUnderMainImgFlag",t>1*a-o),this._changeNavBarBg(t),this._switchNavTabActive(),this._handleLaunchBtnAnimation(t);var r=this.data.flags.showBackToTopFlag;t>1e3&&!r?(this._updateFlags("showBackToTopFlag",!0),!this.data.skinStyle&&this.setData({floatShareAnimation:"animationToTop"})):t<=1e3&&r&&(this._updateFlags("showBackToTopFlag",!1),!this.data.skinStyle&&this.setData({floatShareAnimation:"animationToBottom"}))}else this.setData({"customNavbarData.backgroundOpacity":"1"})},_onNavigateBack:function(){this.data._hasGotobindPin&&(this.setData({_hasGotobindPin:!1}),this._refreshPage())},_getMainInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.actid,o=void 0===t?"":t,a=e.key,r=void 0===a?"":a,i=e.video_talent_id,n=void 0===i?"":i,s=e.video_exclusive_id,u=void 0===s?"":s,d=e.video_promotion_id,c=void 0===d?"":d;this._loadItemInfo(this.data.skuId,{init:!0,needReport:!0,actid:o,key:r,video_talent_id:n,video_exclusive_id:u,video_promotion_id:c})},initLiveCoupon:function(){var e=getApp();this.setData({"littleHornData.isHideLittleHorn":!1,"littleHornData.skuid":this.data.skuId}),1177==e.scene&&this.setData({"littleHornData.channel":1,"littleHornData.liveScene":e.scene}),console.log("中控台组件和直播参数商详打印",JSON.stringify(this.data.littleHornData))},closeVideoLive:function(){this.setData({closeVideoLive:!1})},openVideoLive:function(e){var t=e.currentTarget.dataset,o=t.id,a=t.status;1==a?P.reporter.reportClick(I.click_yugao):2==a&&P.reporter.reportClick(I.click_zhibo),console.log("id:",o,"feedId:",this.data.feedId,"nonceId:",this.data.nonceId),wx.openChannelsLive({finderUserName:o,feedId:this.data.feedId,nonceId:this.data.nonceId,success:function(e){console.log("openChannelsLive成功",e)},fail:function(e){console.log("openChannelsLive-fail",e),"openChannelsLive:fail cancel"!==e.errMsg&&_.show({icon:"none",content:"直播火爆，请稍后再试"})}})},_dealCpsScene:function(){var e=this,t=this.$query,o=t.q,a=t.d,r=t.cpsfrom,i=getApp(),n=d.default.JD.cookie.get("__jda"),s=d.default.JD.cookie.get("unpl");this.setData({"littleHornData.isHideLittleHorn":!1,"littleHornData.skuid":this.data.skuId}),1177==i.scene&&this.setData({"littleHornData.channel":1,"littleHornData.liveScene":i.scene}),o&&"wxchannels"==r&&m.getLoginPromise({loginColor:{biz:"golden-trade"},isNeedOfficialPin:!0,mode:"silent"}).then(function(){e.setData({"littleHornData.q":o,"littleHornData.d":a,"littleHornData.__jda":n,"littleHornData.unpl":s,"littleHornData.channel":1,"littleHornData.liveScene":i.scene}),console.log("cps参数商详打印",JSON.stringify(e.data.littleHornData));try{C.umpHelper.pageViewReport(C.umpHelper.pageIds.detailParameterFour,{pageQuery:{littleHornData:JSON.stringify(e.data.littleHornData)},message:"cps参数商详打印"})}catch(e){console.error(e)}}).catch(function(e){C.umpHelper.pageViewReport(C.umpHelper.pageIds.detailLoginError,{pageQuery:{err:e},message:"登陆异常监控error"})})},_init:function(){var e=(0,P.getClientInfo)(),t=e.windowHeight,o=e.windowWidth;this.setData({windowHeight:t+"px",windowWidth:o+"px"}),this._updateFlags("jxSearchBarSmallText",o<=375)},_checkNeedRefreshPage:function(){var e=(0,P.getProp)(f.getAddress(),"addressName")||((0,P.getProp)(f.getAddress(),"areaName")||"").replace(/_/g,""),t=(0,P.getProp)(this.data,"addressData.address");e&&t&&t!=e&&this._refreshPage({needReport:!0,fckr:1}),this.data.isGotoPlusRefreshPage?this._refreshPage({needReport:!0}):13==(0,P.getProp)(this.data,"domainData.jxPingou.pgBanner.bannerType")?this._refreshPage({needReport:!0}):this._backNeedRefresh&&(this._backNeedRefresh=!1,this._refreshPage({needReport:!0}))},isGoToPlus:function(){this.setData({isGotoPlusRefreshPage:!0})},closePopup:function(){this.setData({"plusPopup.show":!1})},openPlusPopup:function(){this.setData({"plusPopup.show":!0})},_refreshPage:function(e){var t=this.data.skuId,o=this.$query.video_talent_id,a=this.$query.video_exclusive_id,r=this.$query.video_promotion_id;this._loadItemInfo(t,n({video_talent_id:o,video_exclusive_id:a,video_promotion_id:r,needReport:!0},e))},_loadItemInfo:function(){arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.skuId,arguments.length>1&&void 0!==arguments[1]&&arguments[1]},onLittleHornDisplay:function(e){var t=e.detail||{},o=t.type,a=t.isShow;a&&"banner"===o?this.setData({"littleHornData.isHideLittleHorn":!1}):this.setData({"littleHornData.isHideLittleHorn":!0}),console.log("监听中控台展示状态变化",o,a)},onLittleHornDisplay2:function(e){(e.detail||{}).isShow?(console.log("组件展示了"),this.setData({little2:!0})):this.setData({little2:!1})},_detailError:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this._reportPV(!0),this._updateFlags("showSkeletonScreen",!1);var o=""+t.code,a=t.msg,r=(P.ENV.isXcxEnv?getCurrentPages()||[]:[]).length>1;["10001","11002","-10018"].includes(o)?d.default.showModal({content:"对不起，该商品不存在",showCancel:r,cancelText:"返回",confirmText:"去首页",success:function(t){t.confirm?(0,P.gotoUrl)(e,{url:c.getHomePage()}):d.default.navigateBack()}}):["15000","601","11001","11102","11103","11104","11105","11106"].includes(o)?d.default.showModal({content:""+(a||"活动太火爆了,请稍后重试"),showCancel:!0,cancelText:"取消",confirmText:"刷新重试",success:function(t){t.confirm&&e._refreshPage()}}):["-1"].includes(o)?d.default.showModal({content:"页面被偷走了,请稍后刷新再试",showCancel:r,cancelText:"返回",confirmText:"去首页",success:function(t){t.confirm?(0,P.gotoUrl)(e,{url:c.getHomePage()}):d.default.navigateBack()}}):d.default.showModal({content:"网络错误，请稍后重试("+(o||"")+")",showCancel:!0,cancelText:"取消",confirmText:"刷新重试",success:function(t){t.confirm&&e._refreshPage()}})},_detailBizError:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this._reportPV(!0),this._updateFlags("showSkeletonScreen",!1);var o=t.bizRetCode,a=t.bizMsg||"抱歉，小程序内暂不支持购买此商品",r=(0,P.getProp)(t,"data.skuInfo.skuId"),i=(0,P.getProp)(t,"data.skuInfo.venderId")||"0";if("30002"==o)P.reporter.reportExposure(I.EXP_DRUG_JUMP_HEALTHWXAPP_ALERT),d.default.showModal({content:a,cancelText:"暂不",confirmText:"立即打开",success:function(o){o.confirm?(d.default.navigateToMiniProgram({appId:"wx862d8e26109609cb",path:"pages/product/product?wareId="+r+"&venderId="+i,envVersion:"release",complete:function(){e._detailBizError(t)},success:function(){P.reporter.reportClick(I.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_SUCCESS)},fail:function(){P.reporter.reportClick(I.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_FAIL)}}),P.reporter.reportClick(I.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_OPEN)):((0,P.goBack)(e),P.reporter.reportClick(I.CLICK_DRUG_JUMP_HEALTHWXAPP_ALERT_NOT))}});else if("20017"==o)d.default.showModal({content:"抱歉，小程序内暂不支持购买此商品",showCancel:!1,confirmText:"我知道了",success:function(t){(0,P.goBack)(e)}});else if("30005"===o){P.reporter.reportExposure(I.EXP_YJS_JUMP_HEALTHWXAPP_ALERT);var n=t.ext&&t.ext.jkappid?t.ext.jkappid:"wx862d8e26109609cb",s=t.h5Url?t.h5Url:"pages/login/wv-common/wv-common?h5_url=https://diansong.jkcsjd.com/item/"+r+"?venderid="+i+"&source=gwxcx-item";d.default.showModal({content:a,cancelText:"暂不",confirmText:"立即打开",success:function(o){o.confirm?(d.default.navigateToMiniProgram({appId:n,path:s,envVersion:"release",complete:function(){e._detailBizError(t)},success:function(){P.reporter.reportClick(I.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_SUCCESS)},fail:function(){P.reporter.reportClick(I.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_FAIL)}}),P.reporter.reportClick(I.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_OPEN)):((0,P.goBack)(e),P.reporter.reportClick(I.CLICK_YJS_JUMP_HEALTHWXAPP_ALERT_NOT))}})}else d.default.showModal({content:a,showCancel:!1,confirmText:"我知道了",success:function(t){(0,P.goBack)(e)}})},_throttleFun:function(){this.onPageScroll=(0,v.throttle)(this.onPageScroll,300,{trailing:!0}),this.onChangeSku=(0,v.throttle)(this.onChangeSku,500,{trailing:!0}),this.onJump=(0,v.throttle)(this.onJump,800)},_setReportExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=t.skuInfo,r=void 0===a?{}:a,i=t.property,n=void 0===i?{}:i,s=t.priceInfo,u=void 0===s?{}:s,d=t.jdInfo,c=void 0===d?{}:d,p=t.jxPingou,l=void 0===p?{}:p,h=t.userInfo,_=void 0===h?{}:h,g=t.couponGuide,m=void 0===g?{}:g,v=t.spattr,C=void 0===v?{}:v,I=r.skuId,T=r.stockState,E=r.category,k=r.isPop,D=n.isPingou,S=n.isPingouShop,A=n.isFactorySupply,N=n.isPlaceStraight,w=n.hasCouponGuide,x=n.hasSuyuanFlag,L=n.MarketBenefitType,O=n.LiveRecType,R=u.jdPrice,b=c.jdBanner,U=void 0===b?{}:b,B=l.isNewerSingleTuan,j=l.pgPrice,X=l.pgBanner,H=void 0===X?{}:X,M=l.wTuan,F=void 0===M?{}:M,J=_.newerFlag,K=2&O,G=(e.find(function(e){return"fPromoComb"==e.fId})||{}).fData,q=((0,P.getProp)(G,"promotion.activity")||[]).some(function(e){return"1"==(0,P.getProp)(e,"ext.orderFree")}),V=n.zhiyingType,W=C.isJxzy,$=(o||{}).isNoGroup||null,Y=(0,P.getProp)(t,"property.isPingou")&&"sdnp"===(0,P.getProp)(t,"priceInfo.priceType")&&(0,P.getProp)(t,"priceInfo.subPrice")>0,z={33:1,39:2,36:3,34:4,40:8}[T]||-1,Z={33:5,39:5,36:5,34:5,40:6}[T]||-1,Q=f.getAddress().areaId||"",ee={sku:[I,R,z,Z,T].join("|"),area:Q.split("_").join("|"),pingou_price:j||-1};this.$query.share_qywx&&(ee.share_qywx=this.$query.share_qywx),P.reporter.setPvExtraData(ee);var te=void 0;D&&S?te=2:D&&(te=1);var oe={3:"11",4:"12",5:"12",6:"12",7:"8",8:"9",14:"7",16:"13",17:"18"},ae={2:"3",3:"6",5:"1",7:"4",10:"5",11:"7",12:"2",13:"10",14:"16"},re="0";U&&U.bannerType?re=oe[U.bannerType]:H&&H.bannerType&&"7"==(re=ae[H.bannerType])&&(re=F&&F.isNeedHelper?"14":"15");var ie={item_type:te,biz_type:[N?2:A?1:0,getApp()&&!0===getApp()._has_picture_in_picture?1:0,H&&11==H.bannerType?F&&F.needHelperCount>0?1:2:0,-1,-1,-1,this.data.skinStyle&&K?2==O?0:1:-1,q?1:0].join("_"),jd_active_flag:(U&&U.bannerType||"0")+"",pg_active_flag:(H&&H.bannerType||"0")+"",activetype:re,is_miantuan:2==B?"2":"0",price_flag:Y?"6":"0",newer_flag:J+"",isNewerSingleTuan:B,after_discount_price_gray:w?"1":"0",has_after_discount_price:m&&m.purchaseOnePrice?"1":"0",suyuanFlag:x?"1":"0",market_benefit_type:L?""+L:"",testgroup:o&&o.testgroup||"",xintuan:o&&o.xintuan||"",cid:E&&E[0]||"",is_jx_operate:1!=k?2:W&&1==W?3:1==V||2==V?1:0,isNoGroup:$,isFromPinGou:(0,y.getIsTuanOfFriend)((0,P.getProp)(t,"jxPingou.quickTuan.tuanInfo")||[])?1:0};P.reporter.setExtraData(ie)},_addForPayExtraData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.domainExt;return{forpay:e.forpay||"",manforpay:e.manforpay||""}},_reportPV:function(e,t){var o=void 0,a=void 0,r=void 0;t?(o=t.floors,a=t.domain&&t.domain.data,r=t.domain&&t.domain.ext):(o=this.data.floorsData,a=this.data.domainData,r=this.data.domainExt);var i=this.data,s=i.canBuy,u=i.isQianggou,d=a,c=d.skuInfo,p=void 0===c?{}:c,l=d.userInfo,h=void 0===l?{}:l,_=p.skuId,g=p.category,f=void 0===g?[]:g,m=p.venderId,v=h.isNewer,C=o.fFreight,T=void 0===C?{}:C;if(e||_&&f.length>0){this.$query.pps&&w.default.setPPS(this.$query.pp);var E="http://wq.jd.com/wxapp/pages/item/detail/detail?as="+(this.$query.actid||0)+"&pps="+(this.$query.pps||"");P.reporter.reportDetailPV(E,_,m,s?I.EXP_VIEW_CAN_BUY:I.EXP_VIEW_CANNOT_BUY,u,n({shipping:T.desc||"",pgIsNewUser:v?"1":"0"},this._addForPayExtraData(r))),P.reporter.reportExposure(s?I.EXP_VIEW_CAN_BUY:I.EXP_VIEW_CANNOT_BUY)}},_reportZwxPv:function(e){var t=void 0,o=(t=e?e.domain&&e.domain.data:this.data.domainData).baitiaoFfk,a=0;(void 0===o?{}:o).url&&(a=1),P.ZwReport.pv({pageId:T.PAGEID,skuid:this.data.skuId,pparam:{mainsku:this.data.skuId,labellist:{freeinterestlabel:a||0}}})},_getButtonActions:function(e){var t=this.data.domainData,o=(void 0===t?{}:t).buttonInfo,a=void 0===o?{}:o,r=a.main,i=void 0===r?{}:r,n=a.second,s=void 0===n?{}:n,u=[];return i&&i.show&&i.action&&(!e||i.available)&&u.push(i.action),s&&s.show&&s.action&&(!e||s.available)&&u.push(s.action),u},_reportExp:function(){var e=this.data,t=e.floorsData,o=void 0===t?{}:t,a=e.domainData,r=void 0===a?{}:a,i=e.isTuanOfFriend,n=e.discount,s=void 0===n?{}:n,u=e.domainExt,d=void 0===u?{}:u,c=r.property,p=void 0===c?{}:c,l=r.jdInfo,h=void 0===l?{}:l,_=r.jxPingou,g=void 0===_?{}:_,f=r.priceInfo,v=void 0===f?{}:f,C=r.addedService,E=void 0===C?{}:C,k=d.mainButtonType,D=p.isPingou,S=h.jdBanner,y=void 0===S?{}:S,A=g.pgBanner,N=void 0===A?{}:A,w=g.quickTuan,x=void 0===w?{}:w,L=this._getButtonActions(),O=this._getButtonActions(!0),R=!0;if(1==(0,P.getProp)(y,"bannerType")?(P.reporter.reportExposure(I.EXP_PLUSZXSHOP_BANNER),o&&o.fPlusExclusive&&P.reporter.reportExposure(I.EXP_PLUSZXSHOP_OPENTIP),L.includes("plus")&&(O.includes("plus")?P.reporter.reportExposure(I.EXP_PLUSZXSHOP_OPENBTN):P.reporter.reportExposure(I.EXP_PLUSZXSHOP_OPENBTN_GRAY))):2==(0,P.getProp)(y,"bannerType")?(P.reporter.reportExposure(I.EXP_PLUSZX_BANNER),o&&o.fPlusExclusive&&P.reporter.reportExposure(I.EXP_PLUSZX_OPENTIP),L.includes("plus")&&(O.includes("plus")?P.reporter.reportExposure(I.EXP_PLUSZX_OPENBTN):P.reporter.reportExposure(I.EXP_PLUSZX_OPENBTN_GRAY))):3==(0,P.getProp)(y,"bannerType")?P.reporter.reportExposure(I.EXP_YUSHOU,{pext:(0,P.getProp)(y,"ext.pext")}):9==(0,P.getProp)(y,"bannerType")&&P.reporter.reportExposure(I.EXP_WAISTBAND),v.subPrice&&Number(v.subPrice)>0&&("nup"==v.priceType||"rp"==v.priceType||"sdnp"==v.priceType)){var b=v.priceType,U="sdnp"==b?I.EXP_SDNP_TAG:"rp"==b?I.EXP_RP_TAG:I.EXP_NEW_NUP_TAG;P.reporter.reportExposure(U)}if(L.includes("newer_single")?m.isLogin()?P.reporter.reportExposure(I.EXP_QP_BUY_BTN):P.reporter.reportExposure(I.EXP_QP_BUY_BTN_LOGIN):!N||5!=N.bannerType&&9!=N.bannerType||P.reporter.reportExposure(I.EXP_BUTIE_OPEN_TUAN),L.includes("look_like")&&P.reporter.reportExposure(D?I.EXP_JX_LOOK_SIMILAR_BUTTON:I.DETAIL_LOOK_SIMILAR_BUTTON_EXP),L.includes("arrival")&&P.reporter.reportExposure(I.DETAIL_STOCK_NOTICE_EXP),L.includes("yuyue")&&P.reporter.reportExposure(I.EXP_DETAIL_SUBSCRIBE_BTN),L.includes("yuyue_buy_a")&&P.reporter.reportExposure(I.EXP_DETAIL_SUBSCRIBE_SECKILL_BTN),L.includes("regularbuy")&&P.reporter.reportExposure(I.EXP_BOTTOM_BTN_REGULAR_BUY),L.includes("goto_jdhealth")&&P.reporter.reportExposure(I.EXP_GOTO_JDHEALTH_ORDER),L.includes("customize")&&P.reporter.reportExposure(I.EXP_DETAIL_FOOTER_CUSTOMIZE),L.includes("loc_choose")&&P.reporter.reportExposure(I.EXP_CHOOSE_SHOP_BTN),L.includes("addcart")&&("advance_buy"===k?P.reporter.reportExposure(I.EXP_CURRENT_FRONT_BUY):"addcart"===k&&P.reporter.reportExposure(I.EXP_CURRENT_GO_BUY)),i&&P.reporter.reportExposure(I.EXP_FRIEND_TUAN_RECOMMEND),s&&s.coupons&&s.coupons.length&&(P.reporter.reportExposure(I.EXP_DETAIL_COUPON_AREA),D&&P.reporter.reportExposure(I.EXP_FLOOR_DISCOUNT_ALL_PG)),s&&s.promotes&&s.promotes.length&&(P.reporter.reportExposure(I.EXP_FLOOR_PROMOTE),D&&P.reporter.reportExposure(I.EXP_FLOOR_DISCOUNT_ALL_PG)),s&&s.coupons&&s.coupons.some(function(e){return R=1==e.vipCard,e.vipCard})&&(D?P.reporter.reportExposure(R?I.EXP_JXVIP_NOVIP_ROW:I.EXP_JXVIP_ISVIP_ROW):P.reporter.reportExposure(R?I.JDSKU_EXP_JXVIP_NOVIP_ROW:I.JDSKU_EXP_JXVIP_ISVIP_ROW)),o&&o.fAd&&o.fAd.toUrl&&P.reporter.reportExposure(I.EXP_DETAIL_NAME_AD_LINK),o&&o.fPromoComb&&P.reporter.reportExposure(I.EXP_DISCOUNT_FLOOR),o&&o.fClothesColor&&P.reporter.reportExposure(I.GARMENT_COLOR_EXP),o&&o.fService&&D){var B=0,j=(0,P.getProp)(o,"fService.supplier.serviceList");j&&j.length>0&&(B=2==(0,P.getProp)(o,"fService.supplier.type")?2:1),P.reporter.reportExposure(I.EXP_SERVICE_ROW_PG,{pext:B})}if(N&&7==N.bannerType&&(P.reporter.reportExposure(I.EXP_JXAPPZX),O.includes("jx_yinliu")&&P.reporter.reportExposure(I.EXP_JXAPPZX_CREATETUAN_BTN),x&&x.tuanInfo&&x.tuanInfo.length&&P.reporter.reportExposure(I.EXP_JXAPPZX_JOINTUAN)),N&&12==N.bannerType&&(P.reporter.reportExposure(I.EXP_JXAPPNEWERZX),O.includes("jx_yinliu")&&P.reporter.reportExposure(I.EXP_JXAPPNEWERZX_CREATETUAN_BTN),x&&x.tuanInfo&&x.tuanInfo.length&&P.reporter.reportExposure(I.EXP_JXAPPNEWERZX_JOINTUAN)),o&&o.fShop&&P.reporter.reportExposure(I.EXP_DETAIL_SHOP_FLOOR),o&&o.fRank&&P.reporter.reportExposure(I.EXP_ITEM_RANK),o&&o.fNewRank&&P.reporter.reportExposure(I.EXP_ITEM_RANK),o&&o.fJdJingxuan&&P.reporter.reportExposure(I.EXP_JINGXUAN),o&&o.fJxChannel&&P.reporter.reportExposure(I.EXP_PINGOU_HUICHANG_ENTRY,{pext:o.fJxChannel.ptag||""}),o&&o.fSpecialActivity){var X=o.fSpecialActivity.ext||{};if(2==o.fSpecialActivity.type){var H=("1"==X.cardOpen?I.EXP_NEW_SSCARD_OPENED:I.EXP_NEW_SSCARD_UNOPEN)[X.hitType];H&&P.reporter.reportExposure(H)}else 3==o.fSpecialActivity.type&&P.reporter.reportExposure(I.EXP_NEW_SQCARD_UNOPEN)}if(E&&E.tip&&P.reporter.reportExposure(I.ADDED_SERVICES_EXP),(0,P.getProp)(this.data,"domainData.abTest.couponfission")){var M=(0,P.getProp)(this.data,"domainData.abTest.couponfission");P.goldReport.exposure({pageId:T.PAGEID,eid:T.EXP_FISSIONCOUPON,eparam:{mainsku:this.data.skuId}},{abtest:M})}},onChangeCpart:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=t.detail||t,a=o.cpart,r=o.rid,i=void 0===r?"":r,n=(this.data.domainData&&this.data.domainData.property).isPingou;"comment"==a?(0,P.getScrollTop)().then(function(t){e._cpartScrollTop=t,e.setData({cpart:a,cpartChanging:!0,commentRid:i,"layer.comment.show":!0,"customNavbarData.isCustomCapsuleLeft":!0}),n&&e._updateFlags("tjTuanBottomShow",!0),e.$setTimeout(function(){e.setData({cpartChanging:!1}),d.default.pageScrollTo({scrollTop:0,duration:0})},500)}):(this.setData({cpart:a,"layer.comment.show":!1,"customNavbarData.isCustomCapsuleLeft":!1}),d.default.pageScrollTo({scrollTop:this._cpartScrollTop,duration:0}),this._cpartScrollTop=0)},onNavBack:function(){"comment"==this.data.cpart?this.onChangeCpart({cpart:"main"}):d.default.navigateBack()},_loadListen:function(){var e=this;d.default.JD.events.listen("item.chooseShop.addCart",function(t){e.onAddToCart(t,"chooseShop")}),d.default.JD.events.listen("item.chooseShop.choose",function(t){e._renderShopAddress(t)}),d.default.JD.events.listen("item.chooseShop.updateShopInfo",function(t){e._renderShopInfo(t)}),d.default.JD.events.listen("item.chooseShop.changeSku",function(t){e.setData({skuId:t.sku});var o=e.$query.video_talent_id,a=e.$query.video_exclusive_id,r=e.$query.video_promotion_id;e._loadItemInfo(t.sku,{video_talent_id:o,video_exclusive_id:a,video_promotion_id:r})})},_removeListen:function(){d.default.JD.events.remove("item.chooseShop.addCart"),d.default.JD.events.remove("item.chooseShop.choose"),d.default.JD.events.remove("item.chooseShop.updateShopInfo"),d.default.JD.events.remove("item.chooseShop.changeSku")},onShowAsyncFloor:function(e){var t=(Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget.dataset).fId;this.setData(a({},"asyncFloors."+t,!e.detail))},onTriggerEvent:function(e){var t=e.currentTarget.dataset.eventName;t&&d.default.JD.events.trigger(t)},onUpdateData:function(e){var t=e.detail;t.key&&this.setData(a({},""+t.key,t.value))},onClickReport:function(e){var t=(0,P.getEventDataset)(e),o=t.report,a=t.clickrd,r=t.clickrdname,i=t.pext,n=void 0===i?"":i;o&&P.reporter.reportClick(I[o],{pext:n}),a&&P.reporter.reportClick(a,{pext:n}),r&&P.reporter.reportClick(I[r],{pext:n})},onJump:function(e){var t=this;this.onClickReport(e);var o=(0,P.getEventDataset)(e),r=o.type,i=o.url,n=o.urlParamKey,s=o.urlParamValue;if(i)n&&s?(0,P.gotoUrl)(this,{url:i,params:a({},""+n,s)}):(i.indexOf("search")>0?P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_SEARCH,eparam:{mainsku:this.data.skuId}}):i.indexOf("pricereduceNotice")>0?P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_PRICEREDUCTIONREMINDER,eparam:{mainsku:this.data.skuId}}):i.indexOf("comLandingPage")>0&&P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_RANKINGLIST,eparam:{mainsku:this.data.skuId}}),(0,P.gotoUrl)(this,{url:i}));else if("vdpTip"==r){var u=(0,P.getProp)(this.data,"domainData.skuInfo.venderId");(0,E.shopMemberCard)(u).then(function(e){e&&0==e.errcode&&e.result&&e.result.oData&&e.result.oData.strOpenCardUrl?(0,P.gotoUrl)(t,{url:"https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent(""+e.result.oData.strOpenCardUrl)}):_.show({icon:"none",content:S.DEFAULT_ERROR_MSG})}).catch(function(){_.show({icon:"none",content:"网络出错了,请稍后重试"})})}},onCountDownOver:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.$setTimeout(function(){e._refreshPage(t)},500)},onShareAppMessage:function(e){var t=this;return this.data.isSupportAsyncShare?new Promise(function(o,a){t._drawShareCard(function(){var a=(e.target&&e.target.dataset||{}).fshare,r=t.data.domainData,i=void 0===r?{}:r,n=i.priceInfo,s=void 0===n?{}:n,u=i.jxPingou,d=void 0===u?{}:u,c=i.skuInfo,l=void 0===c?{}:c,h=i.wareImage,_=void 0===h?[]:h,g=l||{},f=g.skuId,m=g.skuName,v=_&&_.length>0?_[0].share||_[0].small:"",C=d.pgPrice||s.jdPrice,T=C?"￥"+C+" | "+m:""+m,E=v,k="wxshare",D=t.$query,S=D.utm_source,y=D.utm_medium,A=D.utm_campaign,N=D.EA_PTAG,w=e.target&&e.target.id.indexOf("shareBtn")>-1;t._shareInfoImageUrl?(E=t._shareInfoImageUrl,T="[好友推荐]"+m,k="wxshare_3",P.reporter.reportClick(I.JD_SHARE_FIREND2),(w||"1"===a)&&P.reporter.reportClick(I.JD_SHARE_FLOAT_FIREND_SP)):(P.reporter.reportClick(I.JD_SHARE_FIREND),(w||"1"===a)&&P.reporter.reportClick(I.JD_SHARE_FLOAT_FIREND_NO));var x={sku:f,name:m,price:C,cover:v,from:k,fb:w||"1"===a?"1":"0",orderCashBack:t.$query.orderCashBack||""};return S&&(x.utm_source=S),y&&(x.utm_medium=y),A&&(x.utm_campaign=A),N&&(x.EA_PTAG=N),o({title:T,path:"/pages/item/detail/detail?"+p.querystring(x),imageUrl:E,complete:function(e){t._setLayer("share",!1)}})})}):this.onShareAppMessageSync(e)},onShareAppMessageSync:function(e){var t=this,o=(e.target&&e.target.dataset||{}).fshare,a=this.data.domainData,r=void 0===a?{}:a,i=r.priceInfo,n=void 0===i?{}:i,s=r.jxPingou,u=void 0===s?{}:s,d=r.skuInfo,c=void 0===d?{}:d,l=r.wareImage,h=void 0===l?[]:l,_=c||{},g=_.skuId,f=_.skuName,m=h&&h.length>0?h[0].share||h[0].small:"",v=u.pgPrice||n.jdPrice,C=v?"￥"+v+" | "+f:""+f,T=m,E=this.$query,k=E.utm_source,D=E.utm_medium,S=E.utm_campaign,y=E.EA_PTAG,A=e.target&&e.target.id.indexOf("shareBtn")>-1;P.reporter.reportClick(I.JD_SHARE_FIREND),(A||"1"===o)&&P.reporter.reportClick(I.JD_SHARE_FLOAT_FIREND_NO);var N={sku:g,name:f,price:v,cover:m,from:"wxshare",fb:A?"1":"0",orderCashBack:this.$query.orderCashBack||""};return k&&(N.utm_source=k),D&&(N.utm_medium=D),S&&(N.utm_campaign=S),y&&(N.EA_PTAG=y),{title:C,path:"/pages/item/detail/detail?"+p.querystring(N),imageUrl:T,complete:function(e){t._setLayer("share",!1)}}},onShareTimeline:function(){var e=this.data.domainData,t=void 0===e?{}:e,o=t.priceInfo,a=void 0===o?{}:o,r=t.jxPingou,i=void 0===r?{}:r,n=t.skuInfo,s=void 0===n?{}:n,u=t.wareImage,d=s.skuId,c=s.skuName,p=u&&u.length>0?u[0].share||u[0].small:"",l=i&&i.pgPrice||a.jdPrice,h=l?"【仅￥"+l+"】 "+c:""+c;return P.reporter.reportClick(P.ENV.isPingouXcx?I.CLICK_JX_SHARE_PAGE_STL_CLICK:I.JD_SHARE_FROM_TIMELINE),{title:h,query:"sku="+d,imageUrl:p}},onShareBtnClick:function(e){var t=e.currentTarget.dataset.fshare,o=this.data.domainData;o.property&&o.property.isPingou&&o.property.isPingouShop&&P.reporter.reportClick(I.CLICK_SHARE_BTN_PG),P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_SHAREWECHAT,eparam:{mainsku:this.data.skuId}}),P.ENV.isPingouXcx?P.reporter.reportClick(I.CLICK_JX_SHARE_BTN):P.reporter.reportClick(I.JD_SHARE_RIGHT_BTN_CLICK),this.data.isQQXCX||1==t||this._setLayer("share",!0)},onShowShareDetail:function(){this.setData({hideSharePannel:!0,triggerShowShareDetail:this.data.triggerShowShareDetail+1}),this._setLayer("share",!0)},onShareTimeGuidShow:function(){this._setLayer("sharetl0",!0)},onShareTimeGuidClose:function(){this._setLayer("sharetl0",!1)},onShareTlShow:function(){this.data.sharetlGuidShow?this._setLayer("sharetl2",!0):_.show({icon:"none",content:"请前往小程序使用完整服务",page:this}),P.reporter.reportClick(P.ENV.isPingouXcx?I.CLICK_JX_SHARE_PAGE_STL_BTN:I.JD_SHARE_TIMELINE_LAND_CLICK)},onShareTlClose:function(){this._setLayer("sharetl2",!1)},onSetNavInfo:function(e){var t=e.detail,o=t.isSupportNav,a=void 0!==o&&o,r=t.navHeight,i=void 0===r?0:r,n=t.mainContentHeight,s=void 0===n?0:n,u=t.capsuleHeight,d=void 0===u?32:u,c=t.capsuleMarginTop,p=void 0===c?0:c,l=i-s;this.setData({navHeightGot:!0,navHeight:i,isSupportNav:(!this.data.layer.sharetl1||!this.data.layer.sharetl1.show)&&a,searchBarHeight:d,searchBarMarginTop:p,isNotchScreen:l>=44||"android"==P.ENV.platform&&l>24,statusBarHeight:l,itemNavBaseTop:2*i+64+20})},_setNavMenu:function(e){var t=void 0;t=e?"weapp_pgitem_detail":"weapp_item_detail",this.setData({"customNavbarData.pageKey":t})},onNavTabChange:function(e){var t=this,o=this.data,a=o.domainData;if(!o.disableNavTab){var r=(a.property||{}).isPingou,i=e.target.dataset.anchor;"fRecommend"!=i||this.data.flags.specificAllImageLoaded?(this._scrollToTab(i),this.setData({navCur:i})):(this._updateFlags("specificHoldHeight",!0),(0,P.nextTick)(function(){t._scrollToTab(i),t.setData({navCur:i}),(0,P.onceObserveOut)(t,"#fRecommend",{},function(){t._updateFlags("specificHoldHeight",!1)})}));var n=void 0;switch(i){case"fMainImage":n=1,P.reporter.reportClick(r?I.CLICK_NAV_GOODS:I.DETAIL_NAV_TAB_GOODS);break;case"fEvaluate":n=2,P.reporter.reportClick(r?I.CLICK_NAV_COMMENT:I.DETAIL_NAV_TAB_COMMENT);break;case"fDetails":n=3,P.reporter.reportClick(r?I.CLICK_NAV_DETAIL:I.DETAIL_NAV_TAB_DETAIL);break;case"fRecommend":n=4,P.reporter.reportClick(r?I.CLICK_NAV_REC:I.DETAIL_NAV_TAB_RECOMMEND)}P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_4TAB,eparam:{mainsku:this.data.skuId,click_pos:n}})}},_scrollToTab:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;this.setData({navCur:e});var a=this.data.navHeight+38,r=parseInt(a);d.default.createSelectorQuery().selectViewport().scrollOffset(function(a){d.default.createSelectorQuery().select("#"+e).boundingClientRect(function(e){a&&e&&d.default.pageScrollTo({scrollTop:e.top+a.scrollTop-r+1+o,duration:t})}).exec()}).exec()},_switchNavTabActive:function(){var e=this,t=((0,P.getProp)(this.data,"domainData.navTabs.tabs")||[]).map(function(e){return"#"+e.anchor}).join(","),o=this.data.navHeight+38,a=parseInt(o);this.createSelectorQuery().selectAll(t).boundingClientRect(function(t){var o="";(t||[]).forEach(function(e){e&&e.top<a&&(o=e.id)}),e.setData({navCur:o})}).exec()},_changeNavBarBg:function(e){var t=this.data,o=t.customNavbarData,a=t.isSupportNav,r=t.cpart,i=t.skinStyle,n=o.backgroundOpacity;if(a){var s=e>0?e:0;if(s<=187&&"main"==r){var u=i?""+(s/187).toFixed(2):"0.00";this.setData({disableNavTab:"0.00"==u,"customNavbarData.backgroundOpacity":u})}else parseInt(n)<=1&&this.setData({"customNavbarData.backgroundOpacity":"1",disableNavTab:!1})}},onLiveClose:function(){this._updateFlags("keepSameLiveVideo",!1)},onSpecificAllImageLoaded:function(e){this._updateFlags("specificAllImageLoaded",!(!e||!e.detail))},onShowAddressLayer:function(e){this._setLayer("address",!0),P.reporter.reportClick(I.CLICK_ADDRESS),P.reporter.reportExposure(I.DETAIL_ADDRESS_LAYER_EXP)},onSwitchAddress:function(e){var t=e.detail,o=t.adid,a=t.addressName,r=t.areaName,i=t.addressId,n=t.areaId,s=this.data.addressData.addressId;if(this.setData({"addressData.address":a||r.replace(/_/g,""),"addressData.areaId":n,"addressData.addressId":i}),o){if(o!=s){var u=this.$query.video_talent_id,c=this.$query.video_exclusive_id,p=this.$query.video_promotion_id;this._loadItemInfo(this.data.skuId,{video_talent_id:u,video_exclusive_id:c,video_promotion_id:p,needReport:!0,fckr:1}),d.default.JD.events.trigger("cartrefresh"),d.default.JD.events.trigger("item.adderss.switch",n)}}else{var l=this.$query.video_talent_id,h=this.$query.video_exclusive_id,_=this.$query.video_promotion_id;this._loadItemInfo(this.data.skuId,{video_talent_id:l,video_exclusive_id:h,video_promotion_id:_,needReport:!0,fckr:1})}},onShowLayer:function(e){var t=(0,P.getEventDataset)(e),o=this.data.discount,a=t.type,i=t.selfType,n=(0,P.getProp)(this.data,"domainData.property.isPingou");if("sku"==a&&(P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_SELECTED,eparam:{mainsku:this.data.skuId}}),this._openSkuLayer("",0,"",i),P.reporter.reportClick(I.SKU_FLOOR_VIEW),r(this)),"discount"==a){var s={};if(((0,P.getProp)(this.data,"discount.coupons")||[]).some(function(e){return s=e,e.vipCard})){var u=void 0;n?(P.reporter.reportClick(1==s.vipCard?I.CLICK_JXVIP_ISVIP_ROW:I.CLICK_JXVIP_NOVIP_ROW),u=1==s.vipCard?I.EXP_JXVIP_OPEN:2==s.vipCard?I.EXP_JXVIP_GODCOUPON:I.EXP_JXVIP_NORMALCOUPON):(P.reporter.reportClick(1==s.vipCard?I.JDSKU_CLICK_JXVIP_NOVIP_ROW:I.JDSKU_CLICK_JXVIP_ISVIP_ROW),u=1==s.vipCard?I.JDSKU_EXP_JXVIP_OPEN:2==s.vipCard?I.JDSKU_EXP_JXVIP_GODCOUPON:I.JDSKU_EXP_JXVIP_NORMALCOUPON),u&&P.reporter.reportExposure(u)}P.reporter.reportClick(I.CLICK_DISCOUNT_FLOOR),(0,P.getProp)(this.data,"domainData.property.isPingou")&&P.reporter.reportClick(I.CLICK_COUPON_FLOOR),"canuse"==(0,P.getProp)(this.data,"domainExt.xinren618")&&P.reporter.reportExposure(I.EXP_JXNEWER_COUPON_CANUSE),o&&o.promotes&&o.promotes.length&&P.reporter.reportExposure(I.EXP_DETAIL_PROMOTION)}if(n&&"service"==a){var d=this.data.floorsData,c=void 0===d?{}:d,p=!1,l=!1,h=!1,_=!1,g=(0,P.getProp)(c,"fService.supplier.serviceList");g&&g.length>0&&(p=2==(0,P.getProp)(c,"fService.supplier.type"),l=g.some(function(e){return e&&2==e.type&&e.video&&e.video.length>0}),h=g.some(function(e){return e&&2==e.type&&e.img&&e.img.length>0}),_=g.some(function(e){return e&&3==e.type&&e.img&&e.img.length>0})),P.reporter.reportClick(I.CLICK_SERVICE_ROW_PG,{pext:["service"==a?"0":p?"2":"1",l?"1":"0",h?"1":"0",_?"1":"0"].join("_")})}"service"==a&&P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_LABEL,eparam:{mainsku:this.data.skuId}}),"jxappExclusive"==a&&P.reporter.reportClick(I.CLICK_JXAPP_EXCLUSIVE_FLOOR),this._setLayer(a,!0)},onCloseLayer:function(e){var t=(0,P.getEventDataset)(e).type;"share"==t&&this.setData({hideSharePannel:!1}),this._setLayer(t,!1)},onCloseSkuLayer:function(e,t){var a=this;this._setLayer("sku",!1);var r={};t&&"skuLayer"==t.from?r=t:e&&(r=e.detail||e);var i=r,n=i.sku,s=i.num,u=i.choosedAddedServices,d=i.choosedPromo3cGift;if(u&&u.extServices&&this.setData({_addedServices:u,checkedServiceList:[].concat(o(u.ycServices),o(u.extServices),o(u.svcplus))}),d&&this.setData({promo3cGift:d}),s&&this.setData({goodsNum:s}),n&&this.data.skuId!=n){this.setData({skuId:n}),this._updateFlags("showReturnAppBtnFlag",!1),this._renderShopAddress();var c=this.$query.video_talent_id,p=this.$query.video_exclusive_id,l=this.$query.video_promotion_id;this._loadItemInfo(n,{video_talent_id:c,video_exclusive_id:p,video_promotion_id:l,layerSkuChange:!0}),this.data.flags.forbidAppDetailNavigate&&wx.require("../../common-components/launch-jdapp/util.js",function(e){a.setData({reviewAppParameter:e.getAppSchema("item",{skuId:n,source:"wxapp_review"}),answerAppParameter:e.getAppSchema("item",{skuId:n,source:"wxapp_qa"})})},function(e){var t=e.mod,o=e.errMsg;console.error("path: "+t+", "+o)})}},onShowModalTip:function(e){var t=(0,P.getEventDataset)(e),o=t.title,a=void 0===o?"":o,r=t.content,i=void 0===r?"":r,n="";n=i&&i.join?i.join("<br>"):i.replace("\n","<br>"),i&&g.show({title:a,content:n,align:"left",showCancel:!1,confirmText:"我知道了",confirmColor:"#E93B3D"})},onJxVipHide:function(e){var t=e&&e.detail?e.detail.vipStatus:0;1!=t&&4!=t&&5!=t||this._refreshPage()},onShowGwfxTips:function(){var e=this,t=this._gwfxInfo,o=t.rulesTitle,a=t.rulesContent;o&&a?(g.show({title:o,content:a,align:"left",showCancel:!1,confirmText:"知道了",confirmColor:"#FF4142"}),P.reporter.reportClick(I.EXP_FANXIAN_PRICE_I)):(0,E.getPpmsData)("_specText").then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];(t=t.filter(function(e){return"gouwufanxian"===e.textId})).length&&(e._gwfxInfo.rulesTitle=t[0].textTitle||"活动规则",e._gwfxInfo.rulesContent=t[0].textContent||"",e.onShowGwfxTips())})},_updateCartNum:function(e,t){var o=this;if(e&&!P.ENV.isPingouXcx||(e=d.default.JD.cookie.get("cartNum")),e&&this.setData({"cart.num":e}),t){var a=this.data.goodsNum,r=parseInt(a),i=d.default.createAnimation({duration:666});i.opacity(1).translateY(-10).step().opacity(0).step(),this.setData({"cart.add":r,"cart.ani":i.export()}),this.$setTimeout(function(){var e=d.default.createAnimation({duration:0});e.opacity(0).translateY(0).step(),o.setData({"cart.ani":e.export()})},1332)}},onAddToCart:function(e,t){var o=this,a=(0,P.getEventDataset)(e),r=a.clickMod,i=a.action,s=this.data,u=s.skuId,c=s.goodsNum,p=void 0===c?1:c,l=s._addedServices,h=s.promo3cGift,g=this.data,f=g.domainData,m=void 0===f?{}:f,v=g.shopDetail,C=void 0===v?{}:v,S=g.domainExt,y=m.property,A=void 0===y?{}:y,N=m.spattr,w=void 0===N?{}:N,x=A.isECard,L=w.isXnzt,O=C&&C.id;if(P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_ADDTOCART,eparam:{mainsku:u}}),1==r)return this._openSkuLayer("addToCart",-1,i),void this._setLayer("sku",!0);var R=e&&e.detail||{},b=R.sku,U=R.num,B=R.choosedAddedServices,j=R.choosedPromo3cGift,X=R.eCard,H=R.xnzt;b&&(u=b,p=U||1,l=B,h=j,x=X,L=H);var M=p||1,F=O||"";x?k.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先切换至您的京东账号",skuId:u,instance:this}).then(function(t){(0,E.addCardList)({pin:t.pin||"",skuId:u,num:M}).then(function(){_.show({icon:_.ICON.SUCCESS,content:"加入卡清单成功",page:o}),o._updateCartNum(null,!0),o.onCloseSkuLayer(null,e.detail)}).catch(function(e){console.error(e),o.us.report(o.us.OP_ITEM_ADD_CART,1,e),_.show({icon:_.ICON.ERROR,content:e&&e.code&&"加入卡清单失败("+e.code+")"||"加入卡清单失败",page:o})})}).catch(function(){_.show({icon:_.ICON.ERROR,content:"加入卡清单失败",page:o})}):D.addCart({buyNum:M,type:1==L?3:0,sku:u,shopid:F,str:h,services:l,orderCashBack:this.$query.orderCashBack||""},this.data).then(function(a){"chooseShop"==t?d.default.JD.events.trigger("item.main.addShopCartRes",1):(_.show({icon:_.ICON.SUCCESS,content:"加入购物车成功",page:o}),o.onCloseSkuLayer(null,e.detail)),o._updateCartNum(a,!0),d.default.JD.events.trigger("cartrefresh")}).catch(function(a){"chooseShop"==t?d.default.JD.events.trigger("item.main.addShopCartRes"):(a&&"8969"==a.code?_.show({icon:_.ICON.ERROR,content:a.message||"添加购物车失败，请稍后再试",page:o}):a&&"13"==a.code?console.log(a):_.show({icon:_.ICON.ERROR,content:"添加购物车失败，请稍后再试",page:o}),o.onCloseSkuLayer(null,e.detail))}),"advance_buy"===S.mainButtonType?P.reporter.reportClick(I.CLICK_CURRENT_FRONT_BUY):"addcart"===S.mainButtonType&&P.reporter.reportClick(I.CLICK_CURRENT_GO_BUY),P.reporter.reportClick(I.VIEW_ADD_TO_CART,n({sku_id:u},this.data.liveRecArgs,this._addForPayExtraData())),7==(0,P.getProp)(this.data,"domainData.jxPingou.pgBanner.bannerType")&&P.reporter.reportClick(I.CLICK_JXAPPZX_ADDCART_BTN)},onSubscribe:function(e){var t=(0,P.getEventDataset)(e),o=t.clickMod,a=t.action,r=this.data,i=r.skuId,n=r.goodsNum,s=void 0===n?1:n,u=r._addedServices;if(1==o)return this._openSkuLayer("subscribe",1,a),void this._setLayer("sku",!0);var d=e.detail,c=d.sku,p=d.num,l=d.choosedAddedServices;c&&(i=c,u=l,s=p||1);var h=u||{},_=h.svcplus,g=void 0===_?[]:_,f=h.ycServices,m=void 0===f?[]:f,v=h.extServices,C=void 0===v?[]:v;(0,P.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/yuyueResult/index",params:{sku:i,ybServiceId:C.map(function(e){return e.sku}).join(","),homeServiceId:g.map(function(e){return e.sku}).join(","),buyNum:s,ycServiceId:m.map(function(e){return e.sku}).join(",")}}),this.onCloseSkuLayer(null,e.detail),P.reporter.reportClick(I.DETAIL_SUBSCRIBE_BTN)},onSubscribeAddr:function(e){var t=this,o=(0,P.getEventDataset)(e),a=o.clickMod,r=o.action,i=e.detail.sku,n=this.data,s=n.skinStyle,u=n.domainExt,c=(void 0===u?{}:u).hasYuyue,p=void 0===c?"":c,l=i||this.data.skuId;if(1==a)return this._openSkuLayer("subscribeAddr",1,r),void this._setLayer("sku",!0);var h=function(){p&&t.setData({"domainExt.hasYuyue":""}),(0,P.gotoUrl)(t,{url:"/pages/pay/address/address",params:{redTips:"请选择预约地址，选择后不可修改，中签后只可用该地址下单",editNavigateBackDelta:1,afterSelectAddress:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,P.gotoUrl)(t,{url:"/pages/item_v2/subPackages/pages/yuyueResult/index",params:{sku:l,addrid:e.checkedId,isYuyueDraw:!0}},"","redirectTo")}}})};s&&!p?(d.default.showLoading({title:"预约中"}),(0,E.itemIsReserved)(l).then(function(e){d.default.hideLoading();var o=t.$query.video_talent_id,a=t.$query.video_exclusive_id,r=t.$query.video_promotion_id;e?t._popDialog({show:!0,hideIcon:!0,hideClose:!0,useNewStyle:!0,mediumMsg:"您已预约成功，无需重复预约",confirmBtnTxt:"查看我的预约",cancelBtnTxt:"知道了",onConfirm:function(){(0,P.gotoUrl)(t,{url:"https://wqs.jd.com/my/preorder/mypreorder_v1.shtml?ptag=38723.2.1"})},onCancel:function(){return t._loadItemInfo(l,{video_talent_id:o,video_exclusive_id:a,video_promotion_id:r})}}):h()}).catch(function(){d.default.hideLoading(),h()})):h()},onGotoJdhealth:function(e){var t=(0,P.getEventDataset)(e),o=t.clickMod,a=t.action,r=this.data,i=r.domainData,n=void 0===i?{}:i,s=r.goodsNum,u=void 0===s?1:s,c=n.skuInfo,p=void 0===c?{}:c,l=n.spattr,h=void 0===l?{}:l,_=e.detail.sku||this.data.skuId;if(P.reporter.reportClick(I.CLICK_GOTO_JDHEALTH_ORDER),1==o)return this._openSkuLayer("gotoJdhealth",1,a),void this._setLayer("sku",!0);var g=encodeURIComponent("pages/item/detail/detail?sku="+_);d.default.navigateToMiniProgram({appId:"wx862d8e26109609cb",path:"pages/pay/pay?wareId="+_+"&wareNum="+u+"&venderId="+p.venderId+"&isGlobalPayment="+(h.isOverseaPurchase>0)+"&returnUrl="+g,envVersion:"release"}),this.onCloseSkuLayer(null,e.detail)},onChooseShop:function(e){var t=this._favorablerate>0?"&favorablerate="+this._favorablerate:"",o=this.data,a=o.domainData,r=void 0===a?{}:a,i=o.goodsNum,n=o.curSelectedText,s=r.skuInfo,u=void 0===s?{}:s,d=r.priceInfo,c=void 0===d?{}:d,p=r.spattr,l=void 0===p?{}:p,h=r.wareImage,_=void 0===h?[]:h,g=r.property,f=void 0===g?{}:g,m=u.venderId,v=u.hasStock,C=l.locGroupId,T=f.locYyAc,E=f.locNoSelect,k=e.detail.sku||this.data.skuId,D=f.isPingouShop&&f.isPingou?"2":f.isPingou?"1":"",S={price:c.jdPrice>0?c.jdPrice:""};if(c.subPrice&&c.priceType){var y=c.priceType+"Price";S.priorityPrice=y,S[y]=c.subPrice}c.linePrice&&(S.linePrice=c.linePrice);var A={venderId:m,sku:k,locGroupId:C,priceObj:{priceObj:S},currentSelect:n,goodsNum:{value:i},image:_&&_[0]&&_[0].small||"",isNullStock:!v},N=encodeURIComponent(JSON.stringify(A)),w=(0,P.getEventDataset)(e),x=w.locationid,L=w.address,O=w.id;x?m&&k&&C&&(0,P.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/chooseShop/chooseShop?trans="+N+"&locationid="+(x||"")+"&address="+(L||"")+"&id="+(O||"")+"&isSubscribeCar="+T+"&locAddCartDirect="+E+"&itemType="+D+t},"","navigateToByForce"):m&&k&&C&&(0,P.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/chooseShop/chooseShop?trans="+N+"&isSubscribeCar="+T+"&locAddCartDirect="+E+"&itemType="+D+t},"","navigateToByForce"),this.onCloseSkuLayer(null,e.detail),P.reporter.reportClick(I.CLICK_CHOOSE_SHOP_BTN)},onSubscribeCar:function(e){P.reporter.reportClick(I.DETAIL_YUYUEKANCHE_CLICK);var t=this.data.shopDetail,o=void 0===t?{}:t,a=o&&o.id,r=e.detail.sku||this.data.skuId,i="https://wq.jd.com/pinbind/pintokenredirect?biz=carbrand&url="+encodeURIComponent("https://carbrand.jd.com/m/html/reservationCar.html?skuId="+r+"&storeId="+a);(0,P.gotoUrl)(this,{url:i}),this.onCloseSkuLayer(null,e.detail)},onGotoChongyin:function(e){P.reporter.reportClick(I.DETAIL_CHONGYIN_CLICK);var t=this.data.skuId,o=e.detail.sku;o&&(t=o);var a="https://printing.m.jd.com/index.html#/?skuId="+t;(0,P.gotoUrl)(this,{url:a})},onGotoCustom:function(e){var t=this,o=(0,P.getEventDataset)(e),a=o.clickMod,r=o.action,i=this.data,n=i.skuId,s=i.goodsNum,u=void 0===s?1:s,d=i._addedServices;if(P.reporter.reportClick(I.CLICK_DETAIL_FOOTER_CUSTOMIZE),1==a)return this._openSkuLayer("gotoCustom",1,r),void this._setLayer("sku",!0);var c=e.detail,p=c.sku,l=c.num,h=c.choosedAddedServices;p&&(n=p,d=h,u=l||1),(0,E.getCustomUrl)(n,u,d).then(function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=o.returl,r=o.errcode;if(!a||0!=r)return Promise.reject();(0,P.gotoUrl)(t,{url:"https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent(""+a),params:{omitH5Params:!0}}),t.onCloseSkuLayer(null,e.detail)}).catch(function(e){_.show({content:"网络错误，请稍后重试",icon:_.ICON.ERROR})})},onLookLike:function(e){var t=this.data.domainData,o=void 0===t?{}:t,a=o.priceInfo,r=o.property,i=void 0===r?{}:r,n=a.jdPrice,s=this.data.skuId,u=e.detail.sku;u&&(s=u);var d="https://wqs.jd.com/search/searchsimilar.shtml?sceneid=18&sku="+s+"&jp="+n;(i.isPingouShop||i.isPingou)&&(d="https://wqs.jd.com/wxsq_item_search/jxsimilar.html?sku="+s+"&scene="+(P.ENV.isPingouXcx?"1":"5")),P.reporter.reportClick(i.isPingou?I.CLICK_JX_LOOK_SIMILAR_BUTTON:I.DETAIL_LOOK_SIMILAR_BUTTON),(0,P.gotoUrl)(this,{url:d}),this.onCloseSkuLayer(null,e.detail)},onArrivalNotice:function(e){var t=this.data.domainData,o=(void 0===t?{}:t).property,a=void 0===o?{}:o,r=this.data.skuId,i=e.detail.sku;i&&(r=i),(0,P.gotoUrl)(this,{url:"/pages/item_v2/subPackages/pages/arriveNotice/index",params:{sku:r,itemType:a.isPingou&&a.isPingouShop?"2":a.isPingou&&!a.isPingouShop?"1":""}}),this.onCloseSkuLayer(null,e.detail),P.reporter.reportClick(I.DETAIL_STOCK_NOTICE)},onPlusZxGouOpenPlus:function(e){var t=this.data.domainData,o=(void 0===t?{}:t).buttonInfo,a=(void 0===o?{}:o).second,r=void 0===a?{}:a;(0,P.gotoUrl)(this,{url:r.link}),this.onCloseSkuLayer(null,e.detail),P.reporter.reportClick(1==(0,P.getProp)(this.data,"domainData.jdInfo.jdBanner.banerType")?I.EXP_PLUSZXSHOP_OPENBTN_GRAY:I.CLICK_PLUSZX_OPENBTN)},onBook:function(e){var t=(0,P.getEventDataset)(e),o=t.clickMod,a=t.action,r=this.data,i=r.skuId,s=r.goodsNum,u=void 0===s?1:s,d=(0,P.getProp)(this.data,"domainData.spattr.isOverseaPurchase");if(1==o)return this._openSkuLayer("book",1,a),void this._setLayer("sku",!0);var c=e.detail,p=c.sku,l=c.num,h=c.overseaPurchase;p&&(i=p,u=l||1,d=h);var _="https://wqs.jd.com/order/s_confirm_booking.shtml?commlist="+[i,"",u,i,"1,0,0"].join(",");d>0&&(_+="&globalbuy="+d),(0,P.gotoUrl)(this,{url:_}),P.ENV.isPingouXcx?P.reporter.reportClick(I.VIEW_BUYING,n({},this.data.liveRecArgs,this._addForPayExtraData())):P.reporter.reportClick(I.CLICK_YUSHOU_MAIN_BTN,{pext:(0,P.getProp)(this.data,"domainData.jdBanner.ext.pext")})},onGotoBuy:function(e){var t=this,o=(0,P.getEventDataset)(e),a=o.clickMod,i=o.action,s=this.data,u=s.domainData,d=void 0===u?{}:u,c=s.shopDetail,p=void 0===c?{}:c,l=s.afterDiscount,h=void 0===l?{}:l,g=this.$query,m=g.sourcefrom,v=g.sucurl,C=this.data,y=C.skuId,A=C.goodsNum,N=void 0===A?1:A,w=C._addedServices,x=C.promo3cGift,L=(d.property||{}).isECard,O=h.canGetCoupons,R=void 0===O?[]:O,b=this._getButtonActions();if(b.includes("yuyue_buy_a")&&P.reporter.reportClick(I.DETAIL_SUBSCRIBE_SECKILL_BTN),b.includes("jx_buy")&&P.reporter.reportClick(I.CLICK_PRICE,n({},this.data.liveRecArgs,this._addForPayExtraData())),P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_PAYNOW,eparam:{mainsku:y}}),1==a)return this._openSkuLayer("gotoBuy",1,i),this._setLayer("sku",!0),void r(this);var U=p&&p.id,B=d.jxPingou,j=void 0===B?{}:B,X=d.property,H=void 0===X?{}:X,M=d.spattr,F=void 0===M?{}:M,J=j.maxSingleBuyNum,K=H.isPingou,G=H.isPingouShop,q=b.includes("yuyue_buy_b"),V=P.ENV.isPingouXcx&&G,W=F.isOverseaPurchase,$=F.isXnzt,Y=e.detail,z=Y.sku,Z=Y.num,Q=Y.choosedAddedServices,ee=Y.choosedPromo3cGift,te=Y.eCard,oe=Y.canGetCouponList,ae=Y.actions,re=Y.xnzt,ie=Y.overseaPurchase;z&&(y=z,N=Z||1,w=Q,x=ee,L=te,R=oe,b=ae,$=re,W=ie);var ne=N||1,se=function(){var o=t.$query.orderCashBack,a=t.$query.video_talent_id,r=t.$query.video_exclusive_id,i=t.$query.video_promotion_id;if(L){var s=f.getAddress().addressId;k.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，购买礼品卡前请先切换至您的京东账号",skuId:y,instance:t}).then(function(){var e="https://wq.jd.com/pinbind/pintokenredirect?biz=ecard&url="+encodeURIComponent("https://giftcard.jd.com/giftcardpurchase/mIndex?skuNumInfo="+y+","+ne+"&clientType=1&addressId="+s)+(V?"&pingouchannel=1":"");(0,P.gotoUrl)(t,{url:e})}).catch(function(e){_.show({icon:_.ICON.ERROR,content:e&&e.message||S.DEFAULT_ERROR_MSG})})}else if(U){var u={commlist:[y,U,ne,y,"1,0,0"].join(","),video_talent_id:a,video_exclusive_id:r,video_promotion_id:i,orderCashBack:o};V&&(u.pingouchannel=1),(0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:u})}else{var d=D.getServicesCommList({skuId:y,buyNum:ne},w),c=n({sku:y,num:ne,video_talent_id:a,video_exclusive_id:r,video_promotion_id:i,orderCashBack:o,zp:x,type:1==$?3:0,sourcedata:y},d);q&&(c.sourcefrom="presalefixup"),W>0&&(c.category="global"),1==J&&(c.fixednum=1),V&&(c.pingouchannel=1),K&&(c.bizkey="pingou",c.bizval=0),m&&(c.sourcefrom=m),v&&(c.sucrurl=encodeURIComponent(v)),(0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:c})}t.onCloseSkuLayer(null,e.detail)},ue=this.simplifyCoupons2Detail(R).filter(function(e){return!e.forbidBtn});!K&&ue.length?(0,E.batchDrawCoupons)(ue,y).then(function(e){t._handleGuideCouponsDrawResult(e,se)}):se(),P.reporter.reportClick(I.VIEW_BUYING,n({sku_id:y},this._addForPayExtraData())),P.reporter.reportClick(K?I.CLICK_BUY_PG:I.CLICK_BUY)},onPrepay_charges:function(e){P.reporter.reportClick("7418.59.2");var t=(0,P.getEventDataset)(e);console.log(t);var o=t.url;(0,h.goto)(o,{ptag:"7418.59.1"})},onPrepay_traffc:function(e){P.reporter.reportClick("7418.59.4");var t=(0,P.getEventDataset)(e);console.log(t);var o=t.url;(0,h.goto)(o,{ptag:"7418.59.3"})},onStartTuan:function(e){var t=(0,P.getEventDataset)(e),o=t.clickMod,a=t.action,r=(0,P.getProp)(this.data,"domainData.jxPingou.isNewerSingleTuan"),i=(0,P.getProp)(this.data,"domainData.jxPingou.pgBanner.bannerType");if(P.reporter.reportClick(I.CLICK_GOTO_TUAN,n({},this.data.liveRecArgs,this._addForPayExtraData())),2==r?P.reporter.reportClick(m.isLogin()?I.CLICK_QP_BUY_BTN:I.CLICK_QP_BUY_BTN_LOGIN,this._addForPayExtraData()):P.reporter.reportClick(I.CLICK_OLDER_KAITUAN_BTN),5!=i&&9!=i||P.reporter.reportClick(I.CLICK_BUTIE_OPEN_TUAN),1==o)return this._openSkuLayer("startTuan",2,a),void this._setLayer("sku",!0);this._startTuan(!1,e.detail)},onJoinTuan:function(e){var t=(0,P.getEventDataset)(e),o=t.clickMod,a=t.activeid,r=t.tuanid,i=t.masternickname,s=t.headurl,u=t.bottom,d=t.action;if(u?P.reporter.reportClick(I.CLICK_PINGOU_BOTTOM_TIP,n({isBottomTip:"1"},this.data.liveRecArgs,this._addForPayExtraData())):P.reporter.reportClick(I.CLICK_TUAN,n({isBottomTip:"0"},this.data.liveRecArgs,this._addForPayExtraData())),this.data.isTuanOfFriend&&P.reporter.reportClick(I.CLICK_FRIEND_TUAN_RECOMMEND),a&&(this._tjTuanInfoCur={activeId:a,tuanId:r,nickname:i,headUrl:s}),1==o)return this._openSkuLayer("joinTuan",3,d),void this._setLayer("sku",!0);P.reporter.reportClick(I.CLICK_JOIN_TUAN),this._startTuan(!0,e.detail)},onLiveSeckill:function(e){var t=this,o=(0,P.getEventDataset)(e),a=o.clickMod,r=o.toast,s=o.action,u=e.detail,c=this.data,p=c.skuId,l=c._addedServices,h=this.data,g=h.goodsNum,f=void 0===g?1:g,m=h.domainData,v=void 0===m?{}:m,C=h.afterDiscount,T=void 0===C?{}:C,k=v.jxPingou,S=void 0===k?{}:k,y=v.spattr,A=void 0===y?{}:y,N=v.property,w=(void 0===N?{}:N).isPingouShop,x=S.maxTuanBuyNum,L=f||1,O=T.canGetCoupons,R=void 0===O?[]:O;if(P.reporter.reportClick(I.CLICK_LIVE_SECOND_KILL),r&&r.show){var b=r.title,U=r.content;return this._popDialog({show:!0,hideIcon:!0,hideClose:!0,useNewStyle:!0,title:b,mediumMsg:U,confirmBtnTxt:"继续下单",cancelBtnTxt:"返回直播间",onConfirm:function(){var e=getCurrentPages(),o=e[e.length-1];o&&o.$query&&o.$query.liveMSTuanId&&(o.$query.liveMSTuanId=""),t._refreshPage()},onCancel:function(){(0,P.goBack)(t)}}),void this.onCloseSkuLayer(null,u)}if(1==a)return this._openSkuLayer("liveSeckill",4,s),void this._setLayer("sku",!0);var B=u||{},j=B.sku,X=B.num,H=B.choosedAddedServices,M=B.canGetCouponList;j&&(p=j,L=X||1,l=H,R=M);var F=[(0,E.jxLiveTuanStatus)(p)];R.length&&F.push((0,E.batchDrawCoupons)(R,p)),Promise.all(F).then(function(e){var o=i(e,2),a=o[0],r=o[1],s=(a||{}).ret,c=a.data||{},h=c.bizkey,g=c.bizval;0==s&&h&&g?(x<L&&t.setData({goodsNum:x}),t._handleGuideCouponsDrawResult(r,function(){var e=D.getServicesCommList({skuId:p,buyNum:L},l),o=n({sku:Number(p),num:L,bizkey:h,bizval:g,sourcedata:p},e);P.ENV.isPingouXcx&&w&&(o.pingouchannel=1),A.isOverseaPurchase>0&&(o.category="global"),1==A.isXnzt&&(o.type=3),1==x&&Object.assign(o,{fixednum:1}),(0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:o}),t.onCloseSkuLayer(null,u)})):[1003,1004,1005,1007,1011,1014].includes(s)?_.show({icon:_.ICON.WARNING,content:"抢购失败，请稍后再试",page:t}):[1012,1013].includes(s)?d.default.showModal({content:"活动结束，请看看其他商品吧",showCancel:!1,confirmText:"我知道了"}):_.show({icon:_.ICON.WARNING,content:"活动太火爆，请稍后再试",page:t})}).catch(function(e){_.show({icon:_.ICON.WARNING,content:"活动太火爆，请稍后再试~",page:t})})},onRegularBuy:function(e){var t=(Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e.detail.currentTarget&&e.detail.currentTarget.dataset||{}).url;P.reporter.reportClick(I.CLICK_BOTTOM_BTN_REGULAR_BUY),(0,P.gotoUrl)(this,{url:t||"https://ding.m.jd.com/planOrder.html#/?sku="+this.data.skuId})},_startTuan:function(e){var t=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=this.data,r=a.skuId,s=a._addedServices,u=this.data,c=u.goodsNum,l=void 0===c?1:c,h=u.domainData,g=void 0===h?{}:h,f=u.afterDiscount,m=void 0===f?{}:f,v=u.domainExt,C=(void 0===v?{}:v).isNoGroup,T=g.jxPingou,k=void 0===T?{}:T,S=g.spattr,y=void 0===S?{}:S,A=g.property,N=(void 0===A?{}:A).isPingouShop,w=k.isNewerSingleTuan,x=k.isNewerSingleTuanId,L=k.pgTuanType,O=k.maxTuanBuyNum,R=k.wTuan,b=void 0===R?{}:R,U=k.isCpsNoTuan,B=void 0===U?0:U,j=this.$query,X=j.sourcefrom,H=j.sucurl,M=l||1,F=m.canGetCoupons,J=void 0===F?[]:F,K=b&&b.tuanId,G=k.virtualTuanId,q=this._getButtonActions(),V=o.sku,W=o.num,$=o.choosedAddedServices,Y=o.canGetCouponList,z=o.actions;V&&(r=V,M=W||1,s=$,K=o.wTuanId,G=o.virtualTuanId,J=Y,q=z),(K||G)&&(this._tjTuanInfoCur={tuanId:K||G,nickname:"京喜官方",headUrl:"https://img12.360buyimg.com/img/s80x80_jfs/t1/147863/8/19636/6129/5fe18a33E01076ccc/1505a41705499984.png"}),q.includes("wtuan_join")&&P.reporter.reportClick(I.CLICK_WANTUAN_BTN_CANTUAN,{pext:b.isNeedHelper?"1":"2"});var Z=this._tjTuanInfoCur||{},Q=Z.activeId,ee=Z.tuanId,te=Z.nickname,oe=Z.headUrl,ae=void 0===oe?"https://img12.360buyimg.com/img/s100x100_jfs/t1/144642/9/19703/6567/5fe2b533E989db6d3/164b10f53b99a153.png":oe,re=e?{skuId:r,activeId:Q,tuanId:ee,nickname:te,headUrl:ae}:{skuId:r,isNewerSingleTuan:w,isCpsNoTuan:B};w>0&&!e?re.tuanId=x||"99999":1!=C||e||(re.tuanId="99999"),P.reporter.reportExposure(I.EXP_START_TUAN);var ie=[D.getTuanStatus(re)];J.length&&ie.push((0,E.batchDrawCoupons)(J,r)),Promise.all(ie).then(function(a){var u=i(a,2),c=u[0],l=u[1];c?c.active_time_left<=0?d.default.showModal({title:"提示",content:"该活动已结束，去看看其他拼购商品吧！",showCancel:!1,confirmText:"知道啦",confirmColor:"#E93B3D"}):1!=c.cannot_buy_code?(O<M&&t.setData({goodsNum:O}),t._handleGuideCouponsDrawResult(l,function(){var a=D.getServicesCommList({skuId:r,buyNum:M},s),i=n({activeid:c.active_id,sku:Number(r),num:M,bizkey:"pingou",bizval:c.biz_value,member:c.tuan_member_count,sourcedata:r},a);P.ENV.isPingouXcx&&N&&(i.pingouchannel=1),y.isOverseaPurchase>0&&(i.category="global"),1==y.isXnzt&&(i.type=3),1==O&&Object.assign(i,{fixednum:1}),X&&(i.sourcefrom=X),H&&(e||w>0)&&(i.sucrurl=encodeURIComponent(H)),1==L||5==L?d.default.JD.cookie.get("cd_eid")?((0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:i}),t.onCloseSkuLayer(null,o)):D.getNewerTuanSwitch().then(function(e){if(e){var a=Object.assign({},i,{pindes:c.pid});(0,P.gotoUrl)(t,{url:"https://wqs.jd.com/my/agreement/eid_page.shtml?"+p.querystring(a)})}else(0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:i});t.onCloseSkuLayer(null,o)}).catch(function(e){(0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:i}),t.onCloseSkuLayer(null,o)}):((0,P.gotoUrl)(t,{url:"/pages/pay/index/index",params:i}),t.onCloseSkuLayer(null,o))})):d.default.showModal({title:"提示",content:c.getTuanStatus_text&&c.getTuanStatus_text.checkPayDialog||"该商品仅限新用户"+(e?"参":"开")+"团哦，再看看其他好货吧~",showCancel:!1,confirmText:"知道啦",confirmColor:"#E93B3D"}):d.default.showModal({title:"提示",content:"抱歉，网络跑的有点慢，请稍后重试~",showCancel:!1,confirmText:"知道啦",confirmColor:"#E93B3D"})}).catch(function(o){!(o&&o.isHold)&&_.show({icon:_.ICON.WARNING,content:e?"参团失败，请稍后再试":"开团失败，请稍后再试",page:t})})},_handleTjTuanBottomShow:function(){var e=this;this._tjTuanBottomObserver&&"function"==typeof this._tjTuanBottomObserver.disconnect&&this._tjTuanBottomObserver.disconnect();var t=this.data,o=t.floorsData,a=t.domainData,r=(void 0===a?{}:a).jxPingou,i=void 0===r?{}:r;if(o.fWTuanHelper){if((0,P.getProp)(i,"wTuan.needHelperCount")<=0)return}else if(((0,P.getProp)(i,"quickTuan.tuanInfo")||[]).length<=0)return;try{var n=wx.createIntersectionObserver(this,{thresholds:[.7]});n.relativeToViewport().observe(o.fWTuanHelper?"#fWTuanHelper":"#fQuickTuan",function(t){t&&t.intersectionRatio<.7?e._updateFlags("tjTuanBottomShow",!0):e._updateFlags("tjTuanBottomShow",!1)}),this._tjTuanBottomObserver=n}catch(e){this._updateFlags("tjTuanBottomShow",!0),console.error(e)}},onChangeSku:function(e){var t=(0,P.getEventDataset)(e).sku,o=this.$query.video_talent_id,a=this.$query.video_exclusive_id,r=this.$query.video_promotion_id;this.data.skuId!=t&&(this.setData({skuId:t}),this._loadItemInfo(t,{video_talent_id:o,video_exclusive_id:a,video_promotion_id:r,needReport:!0})),P.reporter.reportClick(I.GARMENT_COLOR_ITEM_CLICK)},_handleAppYl:function(){var e=this,t=this.data.skuId,o=getApp();if(o&&o.isAppShare&&o.isAppShare.status){if(o.isAppShare.fromJxapp&&P.ENV.isPingouXcx){this._updateFlags("showPingouBtnFlag",!0),this._updateFlags("forbidAppDetailNavigate",!o.isAppShare.isCommentAskGuideClosed);var a=this.data.domainData,r=(void 0===a?{}:a).productComments,i=void 0===r?{}:r;this._updateFlags("commentLaunch",i&&i.comments&&i.comments.length>0),o.event.on("commentAskGuideClosed",function(){e._updateFlags("forbidAppDetailNavigate",!1)})}P.ENV.isPingouXcx||wx.require("../../common-components/launch-jdapp/util.js",function(a){var r=a.getSwitchesPromise,i=a.getAppSchema;r.then(function(a){a&&a.isShowLaunchEnterSwitch&&(e._updateFlags("showAppFlag",!0),e._updateFlags("forbidAppDetailNavigate",!o.isAppShare.isCommentAskGuideClosed),o.isAppShare.isCommentAskGuideClosed||(e.setData({reviewAppParameter:i("item",{skuId:t,source:"wxapp_review"}),answerAppParameter:i("item",{skuId:t,source:"wxapp_qa"})}),P.reporter.reportExposure(t==o.isAppShare.sku?I.COMMENT_ASK_APP_LAUNCH_EXP:I.COMMENT_ASK_APP_ACROSS_ITEM_LAUNCH_EXP)),o.event.on("commentAskGuideClosed",function(){e.$setTimeout(function(){e._updateFlags("forbidAppDetailNavigate",!1)},1e3)}))})},function(e){var t=e.mod,o=e.errMsg;console.error("path: "+t+", "+o)})}var n=getCurrentPages();1069==o.scene&&o.referrerInfo&&"wx5dfbe0a95623607b"==o.referrerInfo.appId&&1===n.length&&(this._updateFlags("showReturnAppBtnFlag",!0),P.reporter.reportExposure(I.EXP_RETURN_TO_WEISHI))},onCommentAnswerLaunchClick:function(e){var t=(0,P.getEventDataset)(e).launchType;this.setData({launchType:t,showCommentAnswerLaunch:!0}),P.reporter.reportExposure(I.COMMENT_ASK_APP_LAUNCH_TOAST_EXP)},onCloseCommentAnswerLaunchToast:function(e){this.setData({showCommentAnswerLaunch:!1}),getApp().event.emit("commentAskGuideClosed"),e&&P.reporter.reportClick(I.COMMENT_ASK_APP_LAUNCH_TOAST_CLOSE_CLICK)},onKeepView:function(){"comment"==this.data.launchType?this.onChangeCpart({cpart:"comment"}):(0,P.gotoUrl)(this,{url:"https://wqs.jd.com/faqs/index.html?productId="+this.data.skuId}),this.onCloseCommentAnswerLaunchToast(),P.reporter.reportClick(I.COMMENT_ASK_APP_LAUNCH_TOAST_VIEW_CLICK)},onLaunchClick:function(){if(P.ENV.isPingouXcx)this.showCommentAnswerLaunch=!1,P.reporter.reportClick(I.COMMENT_ASK_APP_LAUNCH_TOAST_OPEN_CLICK);else{var e=getApp();e.event.emit("commentAskGuideClosed"),P.reporter.reportClick(this._baseSkuId==e.isAppShare.sku?I.COMMENT_ASK_APP_LAUNCH_CLICK:I.COMMENT_ASK_APP_ACROSS_ITEM_LAUNCH_CLICK)}},onLaunchAppError:function(){console.log("[商详] APP 唤起协议（评论）",this.reviewAppParameter),console.log("[商详] APP 唤起协议（问答）",this.answerAppParameter),this.setData({triggerLaunchErrorCount:this.data.triggerLaunchErrorCount+1})},onHandleKlDownload:function(e,t){var o=(e&&e.currentTarget&&Object.keys(e.currentTarget.dataset).length?e.currentTarget.dataset:e&&e.detail&&e.detail.currentTarget&&e.detail.currentTarget.dataset)||{},a=o.klCopyType,r=o.klCopySucText,i=o.klCopyFailText,n=o.jumpUrl,s=void 0===n?"":n,u=((0,P.getProp)(this.data,"domainData.jxPingou.pgBanner")||{}).bannerType,d=((0,P.getProp)(this.data,"domainData.jxPingou.ext")||{}).wxappArouseText,c=12==u,p=5==u||10==u,l="";t&&(a=t.klCopyType,r=t.klCopySucText,i=t.klCopyFailText,l=t.klCopyTitle,s=t.jumpUrl||""),"coupon"==a?(r="专享券仅限在京喜APP下单使用%已为您复制口令，打开APP即可下单",i="打开App用券下单更优惠%先收藏商品方便您在App继续下单"):c?(r="限APP新用户可购买%已为您复制口令，打开APP即可下单",i="限APP新用户可购买%请先收藏商品再打开APP下单",P.reporter.reportExposure(I.EXP_JXAPPNEWERZX_KLTOAST)):p&&(P.ENV.isPingouXcx?(r="该商品仅限在京喜App购买%已为您复制口令，打开App即可购买",i="该商品仅限在京喜App购买%您可先收藏商品再打开App购买"):(r="该商品仅限在京喜App或小程序购买%已为您复制口令，打开App即可购买",i="该商品仅限在京喜App或小程序购买%您可先收藏商品再打开App购买 "),d&&(r=d.split("$").join("%"),i=d.split("$")[0])),"coupon"==a||c||p?this.setData({"klCopyConfigParam.klCopyType":"-1","klCopyConfigParam.klCopySucText":r.split("%"),"klCopyConfigParam.klCopyFailText":i.split("%")}):this.setData({"klCopyConfigParam.klCopyType":"0"}),this.setData({"klCopyConfigParam.klCopyTitle":l}),this._setLayer("sku",!1);var h=this.data,_=h.skuId,g=h.triggerKlDownloadGuideCount;this.setData({klCopyConfig:{url:"https://wqitem.jd.com/item/zxview?sku="+_,width:"72",ratio:"65",s:"1",j:s},triggerKlDownloadGuideCount:g+1})},_handleLaunchBtnAnimation:function(e){if(this.data.flags.showAppFlag){var t=this.data,o=t.windowHeight,a=t.launchBarAniFlag;e>o.replace(/\D/g,"")?"1"!=a&&this.setData({launchBarAniFlag:"1"}):"1"==a&&this.setData({launchBarAniFlag:"2"})}var r=this.data,i=r.pgappLauchConfigParam,n=r.navCur,s="fDetails"==n||"fRecommend"==n;i&&i.showBottomBar&&i.setBottomBarVisible!=s&&this.setData({"pgappLauchConfigParam.setBottomBarVisible":s})},onReturnAppError:function(){_.show({content:"请前往应用市场或 APP STORE 下载微视APP"})},onReturnReport:function(){P.reporter.reportClick(I.CLICK_RETURN_TO_WEISHI)},_resetExpand:function(){this.setData({itemTitleStatus:"",itemTitleClass:"",adExpandStatus:""})},_handleTitleExpand:function(){var e=this,t=this.data.domainData,o=(void 0===t?{}:t).property,a=void 0===o?{}:o;(P.ENV.isPingouXcx||a.isPingou)&&this.createSelectorQuery().select("#itemTitle").boundingClientRect(function(t){e.createSelectorQuery().select("#itemTitleText").boundingClientRect(function(o){t&&o&&t.height>0&&o.height>0&&(t.height<o.height?(e.setData({itemTitleStatus:"1"}),P.reporter.reportExposure(I.EXP_ITEM_TITLE_EXPAND_ICON)):t.height-10>o.height&&e.setData({itemTitleClass:"one_line"}))}).exec()}).exec()},_handleAdExpand:function(){var e=this;this.createSelectorQuery().select(".item-ad").boundingClientRect(function(t){e.createSelectorQuery().select(".item-ad-text").boundingClientRect(function(o){t&&o&&t.height>0&&o.height>0&&t.height<o.height&&(e.setData({adExpandStatus:"1"}),P.reporter.reportExposure(I.EXP_DETAIL_NAME_AD_EXPAND))}).exec()}).exec()},onHandleExpand:function(e){var t=e.currentTarget.dataset.key;t&&this.data[t]&&("1"==this.data[t]?(this.setData(a({},""+t,"2")),"adExpandStatus"==t&&P.reporter.reportClick(I.CLICK_DETAIL_NAME_AD_OPEN)):(this.setData(a({},""+t,"1")),"adExpandStatus"==t&&P.reporter.reportClick(I.CLICK_DETAIL_NAME_AD_PUT)),"itemTitleStatus"==t&&P.reporter.reportClick(I.CLICK_ITEM_TITLE_EXPAND_ICON))},_updateFloatPos:function(){var e=this;if(!this.data.cartPosHasAdjusted){var t=this.createSelectorQuery();t?t.select("#fQuickTuan").boundingClientRect(function(t){if(t&&t.height>0&&t.top>200){var o=t.height,a=t.top,r=e.data.windowHeight.replace(/\D/g,""),i=e.data,n=i.cartPosToBottom,s=i.returnToTopToBottom,u=r-n-45-a+6;u>0&&u<o&&e.setData({cartPosToBottom:n+u,returnToTopToBottom:s+u,"bottomWidgetData.bottom":n+u+100+"px"}),e.setData({cartPosHasAdjusted:!0})}else e.setData({cartPosHasAdjusted:!0})}).exec():this.setData({cartPosHasAdjusted:!0})}},onBack2top:function(){P.ZwReport.click({pageId:T.PAGEID,eid:T.CLICK_UPARROW,eparam:{mainsku:this.data.skuId}}),this._updateFlags("showBackToTopFlag",!1),d.default.pageScrollTo({scrollTop:0}),P.reporter.reportClick(I.CLICK_BACK_TO_TOP)},_handleGuideCouponsDrawResult:function(e,t){if(e){var o=0;e.successList.length&&this._updateAfterDiscountCouponsData(e.successList.map(function(e){return e.index})),e.success&&!e.failList.length||(o=100),this.$setTimeout(function(){t&&t()},o)}else t&&t()},onDrawCoupon:function(e,t){var o=this,a=!(arguments.length>2&&void 0!==arguments[2])||arguments[2],r=e&&e.detail,i=t||r.currentTarget.dataset,n=i.applicability,s=i.key,u=i.index,c=i.type,p=i.isjt,h=i.isAppZx,g=i.isZtPrize,f=i.isguide,v=(i.isjxcard,i.level),C=i.roleid,T=i.from,S=i.token,y=t||r.currentTarget.dataset,A=y.isJxNewer,N=y.active;if(t&&(A=!0,N=t.activeName),!n)return!1;if(g)(0,E.jxNewerActiveDraw)({active:N,level:v}).then(function(e){var t=e.retcode,a=e.errmsg,r=void 0===a?"领券失败，请稍后重试":a,i=e.bingolevel;0==t&&i>0?(_.show({icon:"none",content:"领取成功",page:o}),f?o._updateAfterDiscountCouponsData([u]):o._updateCouponsData(u)):_.show({icon:"none",content:r,page:o})});else if(A){if(!v||!N)return!1;t||P.reporter.reportClick(I.CLICK_JXNEWER_COUPON_POPUP);var w=this.data,x=w.domainData,L=void 0===x?{}:x,O=w.floorsData,R=void 0===O?{}:O,b=(0,P.getProp)(R,"fPromoComb.coupon.couponInfo")||[],U=L.ext,B=void 0===U?{}:U;t||m.isLogin()||(l.set("item:jxNewerCoupon",b.filter(function(e){return"xinren618"==e.from})),d.default.JD.cookie.set("jxnewer_coupon_login",1,10)),(0,E.jxNewerActiveDraw)({active:N,level:v}).then(function(e){var a=e.retcode,r=e.errmsg,i=void 0===r?"领券失败，请稍后重试":r,n=e.bingolevel;if(0==a&&n>0)if(t)if(d.default.JD.cookie.get("jxnewer_coupon_login"))_.show({icon:"none",content:"领取成功",page:o}),o._refreshPage();else{var s=o.data.newerLayer;!d.default.JD.cookie.get("detail_newerLayer_pop_2")&&s.popLayerUrl?(o.setData({"newerLayer.show":!0}),d.default.JD.cookie.set("detail_newerLayer_pop_2",1,1440),P.reporter.reportExposure(I.EXP_JXNEWER_COUPON_TOAST_SEND)):o._refreshPage()}else f?o._updateAfterDiscountCouponsData([u]):o._updateCouponsData(u),_.show({icon:"none",content:"领取成功",page:o}),o._refreshPage();else t&&!d.default.JD.cookie.get("jxnewer_coupon_login")||_.show({icon:"none",content:i}),!t&&B&&"unlogin"==B.xinren618&&o._refreshPage();o._hasShowedNewerLayer1=!0,d.default.JD.cookie.del("jxnewer_coupon_login"),l.remove("item:jxNewerCoupon")})}else if(h){if(!v||!N)return!1;(0,E.obtainjxAppCoupon)({active:N,level:v}).then(function(e){var t=e.retcode,a={"<0":"网络开小差了,请稍后再试",1:"网络开小差了,请稍后再试",103:"活动还没开始哟",104:"活动已经结束了",147:"活动太火爆,去看看其它活动吧",1e3:"网络开小差了,请稍后再试",1001:"您已经领过啦",1002:"活动太火爆，没抢到",1003:"活动太火爆，没抢到",default:"领券失败,请稍后再试"};switch(t){case 0:f?o._updateAfterDiscountCouponsData([u]):o._updateCouponsData(u),o._setLayer("discount"),o.onHandleKlDownload(null,{klCopyType:"coupon",klCopyTitle:"领券成功"}),P.reporter.reportExposure(I.EXP_APP_COUPON_GET),P.reporter.reportExposure(I.EXP_APP_COUPON_KL);break;default:_.show({icon:"none",content:t<0?a["<0"]:a[t]||a.default})}}).catch(function(){_.show({icon:"none",content:"领券失败，请稍后重试",page:o})}),P.reporter.reportClick(I.CLICK_APP_COUPON)}else if(v&&N)(0,E.activeDraw)({active:N,level:v}).then(function(e){var t=e.ret,a=e.retmsg,r=void 0===a?"领券失败，请稍后重试":a;switch(t){case 0:_.show({icon:"none",content:"领取成功",page:o}),f?o._updateAfterDiscountCouponsData([u]):o._updateCouponsData(u);break;case 3:case 4:_.show({icon:"none",content:"您已经领取过了哦"}),o._updateCouponsData(u);break;case 26:case 147:_.show({icon:"none",content:"领券的人有点多，请稍后再试"});break;case 19:_.show({icon:"none",content:"小伙伴太热情，券已被抢光了"});break;case 199:_.show({icon:"none",content:"抱歉，该优惠券只限新用户领取"});break;default:_.show({icon:"none",content:r})}}).catch(function(){_.show({icon:"none",content:"领券失败，请稍后重试",page:o})});else if(S||s&&C){var j={999:"领取成功！优惠券将在1分钟内到账。",14:"您已经领取过此优惠券。",15:"您今天已经参加过此活动，请明天再试。",16:"此券今日已经被领完，请明天再来~",17:"此券已经被领完了，下次记得早点来哟~",12:"您的账户级别稍微有点低，需再接再厉哟~",22:"当前领券排队人数太多，请稍晚再尝试领取。",18:"您提交过于频繁，请30秒后再试！",default:"活动太火爆，请您一会再来吧！"};k.checkPinStatus({loginText:"您当前登录的是临时账号，为了您的资产安全，请先登录京东账号",switchText:"您当前登录的是临时账号，为了您的资产安全，请先切换至您的京东账号",skuId:this.data.skuId,instance:this}).then(function(i){(0,E.obtainFreeCoupon)({sceneid:33,key:s,roleid:C,roleId:S}).then(function(i){34==i.code?D.verifyAuth().then(function(e){if(0==e.retcode&&e.url){o._gobackCertifictionFlag=!0,o._drawCouponEv=r;var t=e.url;(0,P.gotoUrl)(o,{url:t})}else _.show({icon:"none",content:j.default})}):54==i.code?d.default.showModal({title:"",content:"亲爱的用户，此券只有实名认证用户才可以领取哦~",cancelText:"稍后再说",confirmText:"实名认证",confirmColor:"#E93B3D",success:function(e){e&&e.confirm&&(0,P.gotoUrl)(this,{url:"https://msc.jd.com/auth/loginpage/wcoo/toAuthPage?source=15&businessType=726"})}.bind(o)}):1e3==i.code&&a?m.doLogin({loginColor:{biz:"golden-trade"}}).then(function(){console.log("登陆态打通方法执行了"),o.onDrawCoupon(e,t,!1)}).catch(function(e){_.show({icon:"none",content:j.default})}):(_.show({icon:"none",content:j[i.code]||i.message||j.default,page:o}),999==i.code||14==i.code||15==i.code?f?o._updateAfterDiscountCouponsData([u]):o._updateCouponsData(u):P.reporter.reportClick(I.DETAIL_COUPON_FAIL),999==i.code&&(3==c&&P.reporter.reportClick(I.DETAIL_DISCOUNT_SUCC),28==c?(P.reporter.reportClick(I.SUCC_COUPON_FLOAT_MM),p&&P.reporter.reportClick(I.SUCC_COUPON_FLOAT_MMJT)):P.reporter.reportClick(I.DETAIL_COUPON_SUCC)))}).catch(function(e){_.show({icon:"none",content:j.default}),P.reporter.reportClick(I.DETAIL_COUPON_FAIL)})}).catch(function(){_.show({icon:"none",content:j.default})})}else s&&"butie"==T&&(0,E.awardcoupon)(s).then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.retcode,a=void 0===t?"":t,r=e.msg;switch(a.toString()){case"2":return o.doLogin();case"164":case"1000":return o.gotoBindPin()}"0"==a?(_.show({icon:"none",content:"领取成功！优惠券将在1分钟内到账",page:o}),f?o._updateAfterDiscountCouponsData([u]):o._updateCouponsData(u)):_.show({icon:"none",content:r||"领券失败,请稍后再试"})}).catch(function(){_.show({icon:"none",content:"领券失败，请稍后重试",page:o})});28==c?(P.reporter.reportClick(I.CLICK_COUPON_FLOAT_MM),p&&P.reporter.reportClick(I.CLICK_COUPON_FLOAT_MMJT)):P.reporter.reportClick(I.VIEW_COUPON),A&&P.reporter.reportExposure(I.EXP_JXNEWER_COUPON_CANUSE),(0,P.getProp)(this.data,"domainData.property.isPingou")&&P.reporter.reportExposure(I.EXP_LAYER_COUPON_CANUSE_PG)},_checkCertifiction:function(){var e=this;this._gotoCertifictionFlag&&(this._gotoCertifictionFlag=!1,D.verifyAuth().then(function(t){0==t.retcode&&e.render(e.data.skuId)})),this._gobackCertifictionFlag&&(this._gobackCertifictionFlag=!1,D.verifyAuth().then(function(t){if(1==t.status){var o=e._drawCouponEv;o&&e.onDrawCoupon(o)}else _.show({icon:"WARNING",content:"未完成实名认证，领券失败",page:e})}))},onCertifiction:function(e){var t=e.detail.currentTarget.dataset,o=t.url,a=t.status;this._gotoCertifictionFlag=!0,0==a?(0,P.gotoUrl)(this,{url:o}):this.gotoBindPin()},simplifyCoupons2Detail:function(e){var t=this;return e.map(function(e){return t._getCouponDetail(e.batchId)||e})},_getCouponDetail:function(e){var t=this.data.floorsData,o=(((void 0===t?{}:t).fPromoComb||{}).coupon||{}).couponInfo;return(void 0===o?[]:o).find(function(t){return t.batchId==e})},_handleJxNewerCoupon:function(){var e=this,t=this.data,o=t.domainExt,a=void 0===o?{}:o,r=t.floorsData,i=void 0===r?{}:r,n=(i&&i.fPromoComb&&i.fPromoComb.coupon&&i.fPromoComb.coupon.couponInfo||[]).filter(function(e){return"xinren618"==e.from});if(d.default.JD.cookie.get("jxnewer_coupon_login")&&l.get("item:jxNewerCoupon").then(function(t){e.onDrawCoupon({},t[0])}),a&&a.xinren618){var s=(a.xinren618_discount||"").replace(/^¥/,""),u=(parseFloat(s||0)+"").split("."),c=u[0]?u[0]:"",p=u[1]?"."+u[1]:"",h={show:!1,hidden:!0,popLayerUrl:a.xinren618_popup,topTips:[a.xinren618_topTips1,a.xinren618_topTips2],discountInt:c,discountFloat:p,quotaDesc:a.xinren618_quotaDesc,couponLimit:a.xinren618_couponLimit||"仅限新用户首单使用",timeDesc:a.xinren618_timeDesc||"有效期：24小时",btnText:"unlogin"==a.xinren618?"立即登录":"我知道了"};if(h.discountInt&&h.quotaDesc||(h.popLayerUrl=""),1154==getApp().scene&&(h.popLayerUrl=""),(0,P.getProp)(this.data,"wantuanInfo.showToast")&&(h.popLayerUrl=""),this.setData({newerLayer:h}),"canuse"==a.xinren618){var _=d.default.JD.cookie.get("detail_newerLayer_pop_1"),g=d.default.JD.cookie.get("jxnewer_coupon_login");!_&&!g&&!this._hasShowedNewerLayer1&&h.popLayerUrl&&(this.setData({"newerLayer.show":!0}),d.default.JD.cookie.set("detail_newerLayer_pop_1",1,1440),P.reporter.reportExposure(I.EXP_JXNEWER_COUPON_TOAST_DRAW)),this._hasShowedNewerLayer1=!0}else"canjoin"==a.xinren618?n&&n[0]&&!d.default.JD.cookie.get("jxnewer_coupon_login")&&this.onDrawCoupon({},n[0]):"unlogin"==a.xinren618&&(!d.default.JD.cookie.get("detail_newerLayer_pop_0")&&!this._hasShowedNewerLayer0&&h.popLayerUrl&&(this.setData({"newerLayer.show":!0}),d.default.JD.cookie.set("detail_newerLayer_pop_0",1,1440),P.reporter.reportExposure(I.EXP_JXNEWER_COUPON_TOAST_LOGIN)),this._hasShowedNewerLayer0=!0,P.reporter.reportExposure(I.EXP_JXNEWER_COUPON_BANNER_LOGIN))}},onJxCouponToastLoad:function(){this.setData({"newerLayer.hidden":!1})},onJxCouponToastBtnClick:function(){var e=this.data.domainExt,t=void 0===e?{}:e;t&&"unlogin"!=t.xinren618?this.onCloseJxCouponToast():(this.doLogin(),P.reporter.reportClick(I.CLICK_JXNEWER_COUPON_TOAST_LOGIN))},onCloseJxCouponToast:function(){this.setData({"newerLayer.show":!1});var e=this.data.domainExt,t=void 0===e?{}:e;t&&"canjoin"==t.xinren618&&this._refreshPage()},doLogin:function(){var e=this;m.doLogin({isNeedErrorToast:!0}).then(function(){e._refreshPage()})},gotoBindPin:function(){var e={returnUrl:encodeURIComponent("/pages/item/detail/detail?sku="+this.data.skuId),sceneid:P.ENV.isPingouXcx?"711394781":"521194460",ptag:(P.ENV.isPingouXcx,"138268.6.21"),navBackType:"navigateBack"};(0,P.gotoUrl)(this,{url:"/pages/my_pages/accountv2/index",params:e}),this.setData({_hasGotobindPin:!0})},_handleShopLive:function(){var e=this,t=(0,P.getProp)(this.data,"domainData.shopbutton")||{};if(t.content){var o=t.styleType,a=void 0===o?"":o,r=t.skuList,i=void 0===r?[]:r,n={1:"0",2:"0",3:"0",5:"1",4:"2"}[a];P.reporter.reportExposure(I.EXP_JDSHOPLIVE_BUBBLE,{pext:[i.length?"1":"0",n].join("_")}),this.$setTimeout(function(){e.setData({"domainData.shopbutton":{}})},5e3)}},onShopLiveClick:function(e){var t=(0,P.getProp)(this.data,"domainData.shopbutton")||{},o=t.styleType,a=void 0===o?"":o,r=t.skuList,i=void 0===r?[]:r,n={1:"0",2:"0",3:"0",5:"1",4:"2"}[a];P.reporter.reportClick(I.CLICK_JDSHOPLIVE_BUBBLE,{pext:[i.length?"1":"0",n].join("_")}),this.onJump(e)},onCloseShopLive:function(e){this.setData({"domainData.shopbutton":{}})},_handlePlusDrawToast:function(){var e=this,t=this.data,a=t.domainData,r=void 0===a?{}:a,i=t.skuId,n=(r||{}).yuyueDrawPop,s=void 0===n?{}:n;s&&s.title&&s.content&&l.get("item:yuyueDrawToast",[]).then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];t.includes(i)||(e._updateFlags("showYuyueDrawToast",!0),l.set("item:yuyueDrawToast",[].concat(o(t),[i]),{expire:"1d"}))})},onCloseYuyueToast:function(e){var t=((0,P.getEventDataset)(e)||{}).handleType,o=void 0===t?"":t;this._updateFlags("showYuyueDrawToast",!1),this[o]&&this[o](e)},_renderShopAddress:function(e){e?(this.setData({shopDetail:e}),this._refreshPage()):this.setData({shopDetail:{}})},_renderShopInfo:function(e){var t=e.goodsNum;this.setData({goodsNum:t}),this._updateCurrentSelect()},_getNearLocShop:function(e){var t=this,o=e.property,a=void 0===o?{}:o,r=e.spattr,i=void 0===r?{}:r,n=e.skuInfo,s=void 0===n?{}:n;if(a&&a.locNoSelect){var u=i.locGroupId,d=s.venderId;wx.getLocation({type:"gcj02",success:function(e){var o=e.longitude,a=e.latitude;(0,E.getNearLocShop)(u,o,a).then(function(e){t.setData({shopDetail:e})})},fail:function(){var e=f.getAddress(),o=e.coordinate,a=e.areaId;if(o){var r=o.split(",");(0,E.getNearLocShop)(u,r[0],r[1]).then(function(e){t.setData({shopDetail:e})})}else if(a){var i=a.split("_");(0,E.getShopListById)({venderid:d,shopgroupid:u,page:1,addressid:i[1],level:2}).then(function(e){if(e&&e.itemList&&e.itemList[0]){var o=e.itemList[0];t.setData({"shopDetail.locationid":i.slice(0,2).join("-")+"-0","shopDetail.id":o.storeId,"shopDetail.name":o.storeName,"shopDetail.addr":o.storeAddress,"shopDetail.phone":o.storePhone})}})}}})}},onPlayCommonVideo:function(e){var t=e.detail.videoUrl;t&&this.setData({"commonVideo.url":t,"commonVideo.show":!0})},onCommonVideoFullscreenchange:function(e){var t=e.detail.fullScreen;this.setData({"commonVideo.isFullScreen":t})},onStopCmmonVideo:function(){if(this.data.commonVideo.isFullScreen){var e=d.default.createVideoContext("video",this);e&&e.exitFullScreen()}this.setData({"commonVideo.show":!1})},onShowVideoToast:function(){var e=this;this.setData({videoToastShow:!0}),this.$clearTimeout(this._videoTimeoutId),this._videoTimeoutId=this.$setTimeout(function(){e.setData({videoToastShow:!1})},2e3)},onUpdateVideoStatus:function(e){this._updateFlags("showCoverImgFlag",!(1==e.detail))},_handleWanTuan:function(){var e=this,t=getApp().systemInfo.SDKVersion,o=11==(0,P.getProp)(this.data,"domainData.jxPingou.pgBanner.bannerType")||14==(0,P.getProp)(this.data,"domainData.jdInfo.jdBanner.bannerType"),a=(0,P.getProp)(this.data,"domainData.jxPingou.wTuan"),r=(0,P.getProp)(this.data,"domainData.skuInfo.hasStock"),i=a||{},n=i.code,s=i.selfCode,u=i.helperMsg,c=i.selfMsg,p=i.friendPin,h=i.friendNickName,_=i.ext,g=void 0===_?{}:_,f=i.helperRemain,m=void 0===f?0:f,C=i.needHelperCount,I=i.currentHelperCount,T=i.shareId,E=g.isFirstHelpSucceed,k=void 0===E?0:E,D=p&&d.default.JD.cookie.get("pin")==p,S=D?[1002,1003].includes(s):[0,5].includes(n),y=D?[7,1001].includes(s):[6,7,9].includes(n),A=!!D&&[1002,1003].includes(s),N=!!D&&[1003].includes(s),w=!!D&&[1002].includes(s),x="我也去看看",L="",O=(0,P.jsonToTplArr)({currentHelperCount:I,limitHelperCount:C-I},D?c:u);D?1003===s?x="我知道了":r||[7,1001].includes(s)?1002===s&&(x="去邀请",L="share"):(y=!0,O=[{type:0,text:"您来晚了，万人团商品已售罄，请看看其他商品吧"}]):h&&(0==n&&1==k?O=(0,P.jsonToTplArr)({friendNickName:h},"已帮{#friendNickName#}助力成功！"):0==n&&1!=k?O=(0,P.jsonToTplArr)({friendNickName:h},"该商品您已帮{#friendNickName#}助力过"):5==n&&(O=(0,P.jsonToTplArr)({friendNickName:h},"{#friendNickName#}的助力人数已满")));var R=!(101==n||!O.length);this.setData({"wantuanInfo.isWanTuan":o,"wantuanInfo.showToast":R,"wantuanInfo.showProgress":S,"wantuanInfo.useNewToast":A,"wantuanInfo.showFailIcon":N,"wantuanInfo.showRemain":w&&m>0,"wantuanInfo.tipsTextArr":O,"wantuanInfo.isSimpleToast":y,"wantuanInfo.toastBtnText":x,"wantuanInfo.isMaster":D,"wantuanInfo.isMasterHelpUndone":1003===s,"wantuanInfo.toastBtnAction":L,"wantuanInfo.useNewShare":(0,v.compareVersion)(t,"2.12.0")>=0||!!T,"wantuanInfo.helperTimeObj":null}),R&&y&&this._popDialog({show:!0,hideIcon:!0,hideClose:!0,useNewStyle:!0,mediumMsg:O.map(function(e){return e.text}).join(""),confirmBtnTxt:"我知道了",onConfirm:function(){e.onCloseHelpToast()}}),o&&a&&l.get("item:wantuanShare").then(function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];e.setData({"wantuanInfo.acceptActiveIdArr":t})}),this._setWanTuanHelperRemain(m)},_setWanTuanHelperRemain:function(e){var t=this;(0,P.getProp)(this.data,"_wanTuanHelperTimer")&&this.$clearTimeout((0,P.getProp)(this.data,"_wanTuanHelperTimer")),!e||e<=0||function e(o){var a=parseInt(p.getServerTime()/1e3),r=o-a;r<=0?t.onCountDownOver({shareid:(0,P.getProp)(t.data,"domainData.jxPingou.wTuan.shareId")}):t.setData({"wantuanInfo.helperTimeObj":(0,P.getTimeDetail)(r),_wanTuanHelperTimer:t.$setTimeout(function(){e(o)},1e3)})}(parseInt(p.getServerTime()/1e3)+parseInt(e))},onWanTuanImgChange:function(e){var t=this;this.data.wantuanInfo&&(this.setData({"wantuanInfo.recentBuyCurIndex":e.detail.current,"wantuanInfo.recentBuyTextAnim":"out"}),this.$setTimeout(function(){t.data.wantuanInfo&&t.setData({"wantuanInfo.recentBuyTextIndex":e.detail.current,"wantuanInfo.recentBuyTextAnim":"in"})},250))},onLogistics:function(e){P.reporter.reportClick(I.CLICK_LOGISTICS);var t=e.currentTarget.dataset.url;t&&(0,P.gotoUrl)(this,{url:t})},onShowWantuanTips:function(){g.show({title:"万人团活动规则",content:"一、 活动承办方\n                    必拼万人团活动由京喜小程序、京喜App、京喜手Q购物（统称“京喜平台”）承办。\n\n                    二、京喜万人团活动规则\n                    【购买条件】\n                    1.“必拼万人团”是本活动的名称，支付成功即成团，可有万人参与成团。\n                    2.本活动的商品分为分享型商品与非分享型商品。\n                    3.非分享型商品可以直接参团购买。\n                    4.分享型商品需要分享给好友进行助力，达到助力门槛后即可解锁购买资格，同时存在部分app专享商品仅限在京喜APP渠道购买。\n                    【分享助力规则】\n                    1.发起人不能给自己助力，并且需要在有效期（该有效期具体以商详页面上有效时间为准）内邀请好友完成助力并参团成功，超出有效期无法助力且不可低价购买万人团商品。\n                    2.在活动有效期内，同一个好友每日仅能帮同一发起人助力一次。\n                    【注意事项】\n                    1.必拼万人团活动商品数量有限，先到先得。\n                    2.每位自然人用户仅能使用一个京东账号参与活动，微信号、QQ、京东帐号、京喜账号、手机号码、收货信息（收货地址、电话、收货人）等任一信息一致或指向同一用户的，视为同一个用户，则第一个参与本活动的账号参与结果有效，其余账号参与结果均视为无效。若发现同一位用户使用不同账号重复参与活动，京喜有权取消其获奖资格。\n                    3. 活动过程中，如用户曾经存在、出现或经京喜合理怀疑有违背诚实信用原则的行为（包括但不限于以不正当手段（如作弊领取、恶意套取、刷信誉、虚假交易、扰乱系统、实施网络攻击等）参与本次活动的行为），京喜有权终止其参与活动，并取消其获奖资格（如奖品已发放，京喜有权追回），如给京喜造成损失的，京喜将保留向违规用户继续追索的权利。\n                    4.如遇不可抗力(包括但不限于重大灾害事件、活动受政府机关指令需要停止举办或调整的、活动中存在大面积作弊行为、活动遭受严重网络攻击或因系统故障导致活动中奖名单大批量出错，活动不能正常进行的)，京喜有权取消、修改或暂停本活动。\n                    5.助力过程中若出现商品售罄的情况，则活动提前结束，无法继续助力或参团购买。\n                    6.必拼万人团活动商品数量有限，用户达到限购门槛后则无法继续购买。\n                    7.若您对活动有疑问，可进入“京喜小程序/京喜APP-我的-客户服务-联系客服“或关注京喜公众号”京喜”中进入“订单服务-在线客服”中咨询。".replace("\n","<br>"),align:"left",showCancel:!1,confirmText:"知道了",confirmColor:"#FF4142"})},onWtuanInvite:function(){var e=this,t=(0,P.getProp)(this.data,"domainData.jxPingou.wTuan"),o=t.needHelperCount,a=t.currentHelperCount,r=t.shareId,i=(0,P.getProp)(this.data,"wantuanInfo.isMasterHelpUndone"),n=function(t){e._popDialog({show:!0,hideIcon:!0,useNewStyle:!0,mediumMsgs:t,confirmBtnShareType:"wantuan",confirmBtnTxt:"立即邀请",onConfirm:function(){e.onWantuanShareClick(),P.reporter.reportClick(I.CLICK_WANTUAN_BTN_CANTUAN_TIP)}},I.EXP_WANTUAN_BTN_CANTUAN_TIP)};r?n(["需邀请"+o+"人帮你助力才能购买",a>0?"\n目前已"+a+"人助力，还需"+(o-a)+"人助力":""]):this._updatePgWantuanShareId().then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.shareId,r=e.remainHours,s=e.remainMins;if(t)if(i)n(["本次助力未完成，已重新发起助力"]);else{var u=r>0?r+"小时":s>0?s+"分钟":"";n(["已参与活动"+(u?"，助力仅剩"+u:""),"快邀请"+(o-(a||0))+"位好友帮你助力吧！"])}else d.default.showToast({title:"活动太火爆了，请稍后再试～",icon:"none",duration:3e3})})},onWantuanShareClick:function(e){var t=this,o=this.data,a=o.skuId,r=o.domainData,i=void 0===r?{}:r,n=o.wantuanInfo,s=(0,P.getProp)(i,"jxPingou.wTuan")||{},u=s.shareId,d=s.activeId,c=s.useJingPassword,p=n.acceptActiveIdArr,h=void 0===p?[]:p,_=(s.ext&&s.ext.msgPushTemplateId||"").split(","),g=(0,P.getEventDataset)(e).position;"5"===(void 0===g?"":g)&&this.onCloseHelpToast(),c&&this.onHandleKlDownload(null,{klCopyTitle:"邀请好友助力",klCopyType:"-1",klCopySucText:["万人团活动商品数量有限","已为您复制口令，快去邀请好友助力吧"],klCopyFailText:["邀请失败，请稍后再试","或前往京喜APP参与万人团活动"],jumpUrl:"https://m.jingxi.com/item/jxview?sku="+a+"&shareid="+u}),wx.canIUse("requestSubscribeMessage")&&!h.includes(d)&&_.length&&!c&&(N.delayShow({tplCount:_.length}),wx.requestSubscribeMessage({tmplIds:_,success:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};N.hide();var o=!0;_.forEach(function(t){"accept"!=e[t]&&(o=!1)}),o&&d&&(h.push(d),n&&t.setData({"wantuanInfo.acceptActiveIdArr":h}),l.set("item:wantuanShare",h,{expire:"1d"}))},fail:function(e){var t=e.errCode,o=e.errMsg;console.error("【商详万人团】wx.requestSubscribeMessage 订阅消息失败",t,o),N.hide()}}))},onWantuanSecondConfirm:function(){var e=this,t=function(t){e._popDialog({show:!0,hideIcon:!0,useNewStyle:!0,mediumMsgs:t,confirmBtnShareType:"wantuan",confirmBtnTxt:"立即邀请好友助力",onConfirm:function(){e.onWantuanShareClick()}})};this._updatePgWantuanShareId().then(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=e.shareId,a=e.remainHours,r=e.remainMins;if(o){var i=a>0?a+"小时":r>0?r+"分钟":"";t([i?"助力时间仅剩"+i+"小时":"已参与活动","快去邀请好友帮你助力吧"])}else d.default.showToast({title:"活动太火爆了，请稍后再试～",icon:"none",duration:3e3})})},onCloseHelpToast:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=(e.currentTarget&&e.currentTarget.dataset||{}).type,o=void 0===t?"":t;(0,P.getProp)(this.data,"wantuanInfo.showToast")&&(this.setData({"wantuanInfo.showToast":!1}),P.reporter.reportClick(I["close"==o?"CLICK_WANTUAN_FRIEND_TOAST_CLOSE":"CLICK_WANTUAN_FRIEND_TOAST"],{pext:0==(0,P.getProp)(this.data,"jxPingou.wTuan.code")?"1":"2"}))},onDialogConfirm:function(e){this.data.dialog.onConfirm&&this.data.dialog.onConfirm(e.detail)},onDialogCancel:function(e){this.data.dialog.onCancel&&this.data.dialog.onCancel(e.detail)},onHideDialog:function(){this.setData({"dialog.show":!1})},onShowPriceInfo:function(){var e=this.data.domainData.priceInfo.priceType,t=this.data.domainData.priceInfo.priceMsg,o=this.data.domainData.priceInfo.priceTitle;if("nup"===e||"sdnp"===e||"rp"===e||"qym"===e||"qynp"===e){var a="",r="",i="";switch(e){case"qym":r=o||"什么是企业价？",i=t||"企业价是京东针对部分商品设置的，一种低于常规价格的优惠价。只有企业用户，才可以享受企业价。";break;case"qynp":r=o||"什么是企业新人价？",i=t||"企业新人价是京东针对部分商品设置的，一种低于常规价格的优惠价。只有从未在京东购买过商品的企业新用户，才可以享受企业新人价。";break;case"rp":r=o||"什么是重逢价？",i=t||"重逢价是面向一段时间内没有登录使用过账号的京东用户提供的专属优惠价格，同一账号仅限享受一次。",a=I.CLICK_RP_I;break;case"sdnp":r=o||"什么是首单新人价?",i=t||"首单新人价是京东针对部分商品进行补贴，一种低于常规价格的优惠价。<br>只有从未在京东购买过商品的新用户，才有机会在首单享受新人价活动优惠。",a=I.CLICK_SDNP_I;break;default:r=o||"什么是新人价？",i=t||"新人价是京东针对部分商品设置的，一种低于常规价格的优惠价。<br>只有从未在京东购买过商品的新用户，才有机会在一定时间内享受多次新人价优惠。",a=I.CLICK_NEW_NUP_I}P.reporter.reportClick(a),g.show({title:r,content:i,align:"left",showCancel:!1,confirmText:"我知道了",confirmColor:"#E93B3D"})}},onShowDialog:function(e){this.setData({dialog:e.detail})},_popDialog:function(e,t){t&&P.reporter.reportExposure(t),this.setData({dialog:e})},goToSsCard:function(){var e=this.data.floorsData.fSpecialActivity;if(2==e.type&&e.toUrl){var t=e.ext||{},o=t.hitType,a=(1==t.cardOpen?I.CLICK_NEW_SSCARD_OPENED:I.CLICK_NEW_SSCARD_UPOPEN)[o];a&&P.reporter.reportClick(a),(0,P.gotoUrl)(this,{url:e.toUrl})}}}))}(u.storeFn);
},{isPage:true,isComponent:true,currentFile:'pages/item/detail/detail.js'});require("pages/item/detail/detail.js");