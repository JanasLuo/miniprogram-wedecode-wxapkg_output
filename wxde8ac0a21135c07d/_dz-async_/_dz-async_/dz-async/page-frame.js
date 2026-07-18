var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('dz-async/components/call-app/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/component-share/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/footer/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/nav/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/components/product/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/gnc/entry/index',{"component":true,"usingComponents":{"header":"../components/header/index","nav":"../components/nav/index","product":"../components/product/index","footer":"../components/footer/index"}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/miniprogram-virtual-number/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/components/poi-merchants-component/index',{"component":true,"usingComponents":{},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('dz-async/wedding-product-shelf/components/nav-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('dz-async/wedding-product-shelf/components/nav/index',{"component":true,"usingComponents":{"navItem":"../nav-item/index"}});__wxCodeSpace__.addComponentStaticConfig('dz-async/wedding-product-shelf/index',{"component":true,"usingComponents":{"nav":"./components/nav/index"}});__wxCodeSpace__.setStyleScope('dz-async/components/poi-merchants-component/index','dB');var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){});;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22components/badge-img/index\x22]{width:100%}\n[is\x3d\x22components/badge/badge\x22]{width:100%}\n[is\x3d\x22food/pages/mt/npm/_hfe/max-lifecycle_5.0.1/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food/pages/mt/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_hfe/max-image_4.0.5-beta.12/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22food2/pages/npm/_max/leez-invalid-state_2.3.37/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_max/mbc-animate-view_0.0.7/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-pan-view_1.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-scrollpicker_2.0.0/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22food2/pages/npm/_meishi/filter_0.1.35/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/smart-tag_0.1.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food2/pages/npm/_meishi/star_1.0.7/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22food3/pages/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gcpoi-skyline/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22gnc/npm/@max/mbc-animate-view/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-scrollpicker/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22gnc/npm/@max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22max-base/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22max-base/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22mc-one-base/react-native/MRNComponents/ActivityIndicator/index\x22]{align-items:center;display:flex;justify-content:center}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-animate-view_0.0.3/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22pepper/components/loading/loading\x22]{width:100%}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22pepper/pages/goodDetail/components/parser/trees/trees\x22]{display:inline}\n[is\x3d\x22shangou/npm/r2x/module-container/lib/container/index\x22]{position:relative}\n[is\x3d\x22shangou/sub-trade/restaurant/sg-scroll-view/sg-scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22sub_medicine2/medicine2/pages/wmp/drug-poi/scroll-view/scroll-view\x22]{display:block;overflow:hidden;position:relative}\n[is\x3d\x22ticketMaxLanding/components/calendar/Components/CalendarCell\x22]{height:100%;width:100%}\n[is\x3d\x22ticketMaxLanding/npm/_hfe/max-imagebackground/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketMaxLanding/npm/_max/mbc-sensor/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-image_4.1.0/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ticketOrderDetail/npm/_hfe/max-imagebackground_4.0.2/lib/miniapp-wechat/index\x22]{-webkit-box-align:stretch;-webkit-box-direction:normal;-webkit-box-orient:vertical;align-items:stretch;border:0 solid #000;box-sizing:border-box;display:flex;flex-basis:auto;flex-direction:column;flex-shrink:0;margin:0;min-height:0;min-width:0;padding:0;z-index:0}\n[is\x3d\x22ticketOrderDetail/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-image_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/leez-loading-icon_2.5.5/npm/_hfe/max-image/lib/miniapp-wechat/index\x22]{font-size:0}\n[is\x3d\x22ugc/pages/meituan/max/npm/_max/mbc-sensor_0.0.5/lib/miniapp-wechat/index\x22]{align-content:flex-start;border:0 solid #000;box-sizing:border-box;display:flex;flex-direction:column;flex-shrink:0;margin:0;min-width:0;padding:0;position:relative}\n[is\x3d\x22waimai-mt-sub-1/packages/restaurant/restaurant/mach_pro_waimai_restaurant_food_list_page/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_combo_page_general/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-3/packages/machpro-restaurant-template/mach_pro_waimai_restaurant_shop_cart_main/custom-component/components/list\x22]{height:100%;width:100%}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22waimai-mt-sub-6/packages/index/channel-page/poilist-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22waimai-mt/npm/r2x/module-container1_5_2/lib/container/index\x22]{position:relative}\n[is\x3d\x22waimai-mt/pages/index/components/mt-back/mt-back\x22]{-webkit-box-flex:0;-webkit-flex:0 0 auto;flex:0 0 auto}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-item\x22]{display:inline-block}\n[is\x3d\x22zhenguo/components/miniprogram-recycle-view/recycle-view\x22]{display:block;width:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/cities\x22]{height:100%}\n[is\x3d\x22zhenguo/subpackage/products/search/components/keyword\x22]{height:100%}\n",])();setCssToHead([],undefined,{path:"./dz-async/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/dz-async/');$gwx6_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_0 || [];
function gz$gwx6_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'launchAppUrl']])
Z([3,'callAppError'])
Z([3,'callAppSuccess'])
Z([3,'launchAppBtn'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'fromAppShare']]],[[7],[3,'canGuideService']]])
Z([3,'none'])
Z([3,'launchApp'])
Z([3,'true'])
Z([a,[[7],[3,'btnName']]])
Z([3,'openContact'])
Z(z[3])
Z([[2,'||'],[[7],[3,'fromAppShare']],[[2,'!'],[[7],[3,'canGuideService']]]])
Z([3,'contact'])
Z([3,'https://p0.meituan.net/travelcube/ade28988fff03e60a19383a69746ed1534330.png'])
Z([[7],[3,'pathUrl']])
Z(z[7])
Z([a,z[8][1]])
Z([3,'return false'])
Z([3,'contact-modal-container'])
Z([[2,'!'],[[7],[3,'showContactModal']]])
Z([3,'contact-modal'])
Z([3,'modal-image'])
Z([3,'https://p0.meituan.net/travelcube/27c0edfc15861e77192828fbc65380cf65984.png'])
Z(z[9])
Z([3,'modal-btn'])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,' '])
Z(z[7])
Z([3,'立即打开'])
Z([3,'hideMask'])
Z([3,'close-contact-btn'])
Z([3,'https://p0.meituan.net/travelcube/3bc20c1707eedd32a174198cba0cf1e85572.png'])
Z(z[31])
Z(z[17])
Z([3,'bg-mask'])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_0=true;
var x=['./dz-async/components/call-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_0_1()
var oB=_mz(z,'button',['appParameter',0,'binderror',1,'bindlaunchapp',1,'class',2,'hidden',3,'hoverClass',4,'openType',5,'plain',6],[],e,s,gg)
var xC=_oz(z,8,e,s,gg)
_(oB,xC)
_(r,oB)
var oD=_mz(z,'button',['bindcontact',9,'class',1,'hidden',2,'openType',3,'sendMessageImg',4,'sendMessagePath',5,'showMessageCard',6],[],e,s,gg)
var fE=_oz(z,16,e,s,gg)
_(oD,fE)
_(r,oD)
var cF=_mz(z,'view',['catchtouchmove',17,'class',1,'hidden',2],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',20,e,s,gg)
var oH=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(hG,oH)
var cI=_mz(z,'button',['bindcontact',23,'class',1,'openType',2,'sendMessageImg',3,'sendMessagePath',4,'sendMessageTitle',5,'showMessageCard',6],[],e,s,gg)
var oJ=_oz(z,30,e,s,gg)
_(cI,oJ)
_(hG,cI)
_(cF,hG)
var lK=_mz(z,'image',['bindtap',31,'class',1,'src',2],[],e,s,gg)
_(cF,lK)
_(r,cF)
var aL=_mz(z,'view',['bindtap',34,'catchtouchmove',1,'class',2,'hidden',3],[],e,s,gg)
_(r,aL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/call-app/index.wxml'] = [$gwx6_XC_0, './dz-async/components/call-app/index.wxml'];else __wxAppCode__['dz-async/components/call-app/index.wxml'] = $gwx6_XC_0( './dz-async/components/call-app/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/call-app/index.wxss'] = setCssToHead([".",[1],"contact-modal-container{left:50%;position:fixed;text-align:center;top:50%;transform:translate(-50%,-50%);z-index:3}\n.",[1],"modal-desc{color:#802a00;font-family:PingFangSC-Regular;font-size:",[0,30],";left:",[0,50],";position:absolute;top:",[0,54],"}\n.",[1],"modal-image{height:",[0,270],";margin-top:",[0,30],";width:",[0,560],"}\n.",[1],"contact-modal{background:#fff;border-radius:",[0,20],";height:100%;width:",[0,620],"}\n.",[1],"contact-modal wx-button{background:linear-gradient(135deg,#ffd000,#ffbd00);border:none;border-radius:",[0,20],";color:#222;font-family:PingFangSC-Semibold;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";margin:",[0,42]," auto ",[0,50],";width:",[0,560],"}\n.",[1],"contact-modal wx-button::after{border:none}\n.",[1],"close-contact-btn{height:",[0,72],";margin-top:",[0,80],";width:",[0,72],"}\n.",[1],"bg-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:2}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./dz-async/components/call-app/index.wxss:1:609)",{path:"./dz-async/components/call-app/index.wxss"});
}$gwx6_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_1 || [];
function gz$gwx6_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'maskShow']])
Z([3,'mask'])
Z([a,[3,'share '],[[2,'?:'],[[7],[3,'rewardRules']],[1,'rules'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'rewardRules']],[[6],[[7],[3,'rewardRules']],[3,'length']]],[[7],[3,'optionShow']]])
Z([3,'rules-box'])
Z([3,'rules-title'])
Z([3,'rules-title-l'])
Z([3,'商家奖励规则'])
Z([3,'goRulePage'])
Z([3,'rules-title-r'])
Z([3,'参与规则'])
Z([3,'rules-content'])
Z([a,[3,' '],[[7],[3,'rewardRules']],[3,' ']])
Z([[7],[3,'optionShow']])
Z([3,'share-option'])
Z([3,'shareToFriend'])
Z([3,'customform-button'])
Z([3,'comp_share'])
Z([3,'share'])
Z([3,'option-item'])
Z([3,'option-image'])
Z([3,'https://p0.meituan.net/codeman/c5faea63e9a27ee2fb8bafbd8eae14f98446.png@90w_90h_80q'])
Z([3,'分享给好友'])
Z([3,'showShareFriend'])
Z(z[19])
Z(z[20])
Z([3,'https://p1.meituan.net/codeman/ae07a99fa223b69832e9145557570f318840.png@90w_90h_80q'])
Z([3,'生成海报'])
Z(z[13])
Z([3,'cancelOption'])
Z([3,'btn-cancel'])
Z([3,'取消'])
Z([[2,'!'],[[7],[3,'optionShow']]])
Z([3,'share-head'])
Z([3,'head-text'])
Z([a,[[7],[3,'headText']]])
Z([3,'closeOption'])
Z([3,'img-cancel'])
Z([3,'https://p1.meituan.net/codeman/78fe7a99db98420cb75682cbe3f65dbe729.png@60w_60h_80q'])
Z(z[32])
Z([3,'share-friend'])
Z([3,'poi_pic'])
Z([3,'made-canvas'])
Z([3,'made-pic'])
Z([3,'widthFix'])
Z([[7],[3,'tempFilePath']])
Z([3,'save-btn-image'])
Z(z[44])
Z([3,'https://p1.meituan.net/codeman/c66d3e2d4a50abadbbc04a081edf7b36116938.png@340w_90h_80q'])
Z([[7],[3,'isOpenSetting']])
Z([3,'openShareSet'])
Z([3,'pic-button'])
Z([3,'openSetting'])
Z([[2,'!'],[[7],[3,'isOpenSetting']]])
Z([3,'saveImage'])
Z(z[51])
Z([3,'share-tips'])
Z([3,'保存图片到相册，你可以分享海报'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_1=true;
var x=['./dz-async/components/component-share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_1_1()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',1,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',2,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,3,e,s,gg)){xQ.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',4,e,s,gg)
var cW=_n('view')
_rz(z,cW,'class',5,e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',6,e,s,gg)
var lY=_oz(z,7,e,s,gg)
_(oX,lY)
_(cW,oX)
var aZ=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var t1=_oz(z,10,e,s,gg)
_(aZ,t1)
_(cW,aZ)
_(oV,cW)
var e2=_n('view')
_rz(z,e2,'class',11,e,s,gg)
var b3=_oz(z,12,e,s,gg)
_(e2,b3)
_(oV,e2)
_(xQ,oV)
}
var oR=_v()
_(oP,oR)
if(_oz(z,13,e,s,gg)){oR.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',14,e,s,gg)
var x5=_mz(z,'button',['bindtap',15,'class',1,'data-share',2,'openType',3],[],e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',19,e,s,gg)
var f7=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(o6,f7)
var c8=_n('text')
var h9=_oz(z,22,e,s,gg)
_(c8,h9)
_(o6,c8)
_(x5,o6)
_(o4,x5)
var o0=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var cAB=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(o0,cAB)
var oBB=_n('text')
var lCB=_oz(z,27,e,s,gg)
_(oBB,lCB)
_(o0,oBB)
_(o4,o0)
_(oR,o4)
}
var fS=_v()
_(oP,fS)
if(_oz(z,28,e,s,gg)){fS.wxVkey=1
var aDB=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var tEB=_oz(z,31,e,s,gg)
_(aDB,tEB)
_(fS,aDB)
}
var cT=_v()
_(oP,cT)
if(_oz(z,32,e,s,gg)){cT.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',33,e,s,gg)
var bGB=_n('text')
_rz(z,bGB,'class',34,e,s,gg)
var oHB=_oz(z,35,e,s,gg)
_(bGB,oHB)
_(eFB,bGB)
var xIB=_mz(z,'image',['bindtap',36,'class',1,'src',2],[],e,s,gg)
_(eFB,xIB)
_(cT,eFB)
}
var hU=_v()
_(oP,hU)
if(_oz(z,39,e,s,gg)){hU.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',40,e,s,gg)
var hMB=_mz(z,'canvas',['canvasId',41,'class',1],[],e,s,gg)
_(oJB,hMB)
var oNB=_mz(z,'image',['class',43,'mode',1,'src',2],[],e,s,gg)
_(oJB,oNB)
var cOB=_mz(z,'image',['class',46,'mode',1,'src',2],[],e,s,gg)
_(oJB,cOB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,49,e,s,gg)){fKB.wxVkey=1
var oPB=_mz(z,'button',['bindopensetting',50,'class',1,'openType',2],[],e,s,gg)
_(fKB,oPB)
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,53,e,s,gg)){cLB.wxVkey=1
var lQB=_mz(z,'button',['bindtap',54,'class',1],[],e,s,gg)
_(cLB,lQB)
}
var aRB=_n('view')
_rz(z,aRB,'class',56,e,s,gg)
var tSB=_oz(z,57,e,s,gg)
_(aRB,tSB)
_(oJB,aRB)
fKB.wxXCkey=1
cLB.wxXCkey=1
_(hU,oJB)
}
xQ.wxXCkey=1
oR.wxXCkey=1
oR.wxXCkey=3
fS.wxXCkey=1
cT.wxXCkey=1
cT.wxXCkey=3
hU.wxXCkey=1
hU.wxXCkey=3
_(bO,oP)
_(eN,bO)
}
eN.wxXCkey=1
eN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/component-share/index.wxml'] = [$gwx6_XC_1, './dz-async/components/component-share/index.wxml'];else __wxAppCode__['dz-async/components/component-share/index.wxml'] = $gwx6_XC_1( './dz-async/components/component-share/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/component-share/index.wxss'] = setCssToHead([".",[1],"mask{background:rgba(0,0,0,.7);height:90%;left:0;top:0;z-index:1001}\n.",[1],"mask,.",[1],"share{position:fixed;width:100%}\n.",[1],"share{background-color:#fafafa;border-radius:",[0,20]," ",[0,20]," 0 0;bottom:0}\n.",[1],"customform-button{background-color:inherit;display:inline;font-size:inherit;line-height:inherit;padding-left:0;padding-right:0;text-align:left}\n.",[1],"customform-button::after{content:\x22\x22;display:none}\n.",[1],"share-head{color:#666;font-size:",[0,28],";height:",[0,114],";line-height:",[0,114],";padding:0 ",[0,20],";text-align:center}\n.",[1],"share-option{display:flex;flex-direction:row;height:",[0,330],";width:100%}\n.",[1],"option-item{color:#999;flex:1;font-size:",[0,24],";height:",[0,330],";position:relative;text-align:center;width:",[0,375],"}\n.",[1],"rules-box{padding:",[0,30]," ",[0,30]," 0}\n.",[1],"rules-title{align-items:center;display:flex;height:",[0,45],";justify-content:space-between;margin-bottom:",[0,12],"}\n.",[1],"rules-title-l{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,32],"}\n.",[1],"rules-title-r{color:#222;font-size:",[0,22],"}\n.",[1],"rules-content,.",[1],"rules-title-r{font-family:PingFangSC-Regular}\n.",[1],"rules-content{color:#999;font-size:",[0,24],"}\n.",[1],"rules .",[1],"option-item,.",[1],"rules .",[1],"share-option{height:auto}\n.",[1],"rules .",[1],"option-image{padding-top:",[0,46],"}\n.",[1],"rules .",[1],"option-item{padding-bottom:",[0,46],"}\n.",[1],"option-image{display:block;height:",[0,90],";margin:0 auto ",[0,16],";padding-top:",[0,118],";width:",[0,90],"}\n.",[1],"btn-cancel{border-top:",[0,1]," solid #e5e5e5;color:#666;font-size:",[0,32],";height:",[0,100],";line-height:",[0,100],";margin-bottom:",[0,45],";text-align:center}\n.",[1],"share-friend{display:flex;flex-direction:column;height:",[0,994],"}\n.",[1],"img-cancel{box-sizing:border-box;height:",[0,60],";padding:",[0,18],";position:absolute;right:",[0,30],";top:",[0,27],";width:",[0,60],"}\n.",[1],"made-canvas,.",[1],"made-pic{background:#fff;box-shadow:0 ",[0,9]," ",[0,24]," 0 #f2f2f2;height:",[0,690],";left:0;margin:0 auto;position:absolute;right:0;width:",[0,490],"}\n.",[1],"made-canvas{left:",[0,9000],"}\n.",[1],"pic-button,.",[1],"save-btn-image{background:transparent;height:",[0,90],";left:0;margin:0 auto;position:absolute;right:0;top:",[0,847],";width:",[0,340],"}\n.",[1],"share-tips{color:#666;font-size:",[0,24],";height:",[0,33],";line-height:",[0,33],";position:absolute;text-align:center;top:",[0,972],";width:100%}\n.",[1],"pic-button:after{border:none}\n",],undefined,{path:"./dz-async/components/component-share/index.wxss"});
}$gwx6_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_2 || [];
function gz$gwx6_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'moreRedirectText']])
Z([a,[3,'shelf-footer '],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'dp'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'mt']],[1,'mt'],[1,'']]])
Z([3,'goToMoreProducts'])
Z([3,'shelf-footer-btn'])
Z([a,[[7],[3,'moreRedirectText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_2=true;
var x=['./dz-async/components/gnc/components/footer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_2_1()
var bUB=_v()
_(r,bUB)
if(_oz(z,0,e,s,gg)){bUB.wxVkey=1
var oVB=_n('view')
_rz(z,oVB,'class',1,e,s,gg)
var xWB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oXB=_oz(z,4,e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
_(bUB,oVB)
}
bUB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/footer/index.wxml'] = [$gwx6_XC_2, './dz-async/components/gnc/components/footer/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/footer/index.wxml'] = $gwx6_XC_2( './dz-async/components/gnc/components/footer/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/gnc/components/footer/index.wxss'] = setCssToHead([".",[1],"shelf-footer-btn{border:",[0,2]," solid;border-radius:",[0,41],";box-sizing:border-box;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,80],";line-height:",[0,80],";margin:",[0,30]," auto;text-align:center;width:",[0,660],"}\n.",[1],"shelf-footer.",[1],"dp .",[1],"shelf-footer-btn{background:url(\x22https://p1.meituan.net/ktv/19eb5a07-0163-43a9-8b22-602ba992087c.png@500h_500w_2e_1l\x22) no-repeat;background-position-x:",[0,452],";background-position-y:center;background-size:",[0,12]," ",[0,22],";border-color:#f63;color:#f63}\n.",[1],"shelf-footer.",[1],"mt .",[1],"shelf-footer-btn{background:url(\x22https://p1.meituan.net/ktv/d5709be4-df65-4f94-bed6-6e692c9588e9.png@500h_500w_2e_1l\x22) no-repeat;background-position-x:",[0,452],";background-position-y:center;background-size:",[0,12]," ",[0,22],";border-color:#00bbbc;color:#00bbbc}\n",],undefined,{path:"./dz-async/components/gnc/components/footer/index.wxss"});
}$gwx6_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_3 || [];
function gz$gwx6_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isListPage']]])
Z([3,'shelf-header-wrapper'])
Z([3,'header-left'])
Z([[6],[[7],[3,'navData']],[3,'icon']])
Z([3,'header-title-icon'])
Z([a,[3,'background: url('],z[3],[3,') no-repeat;background-size: contain;']])
Z([3,'header-title'])
Z([a,[[6],[[7],[3,'navData']],[3,'name']]])
Z([3,'header-right'])
Z([3,'shelf-tags-wrapper'])
Z([3,'index'])
Z([[6],[[7],[3,'navData']],[3,'shelfComponentTags']])
Z(z[10])
Z([3,'shelf-tag-item'])
Z([3,'item-icon'])
Z([a,z[5][1],[[6],[[7],[3,'item']],[3,'icon']],z[5][3]])
Z([3,'item-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'desc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_3=true;
var x=['./dz-async/components/gnc/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_3_1()
var cZB=_v()
_(r,cZB)
if(_oz(z,0,e,s,gg)){cZB.wxVkey=1
var h1B=_n('view')
_rz(z,h1B,'class',1,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',2,e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,3,e,s,gg)){c3B.wxVkey=1
var o4B=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
_(c3B,o4B)
}
var l5B=_n('view')
_rz(z,l5B,'class',6,e,s,gg)
var a6B=_oz(z,7,e,s,gg)
_(l5B,a6B)
_(o2B,l5B)
c3B.wxXCkey=1
_(h1B,o2B)
var t7B=_n('view')
_rz(z,t7B,'class',8,e,s,gg)
var e8B=_n('view')
_rz(z,e8B,'class',9,e,s,gg)
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_n('view')
_rz(z,hEC,'class',13,oBC,xAC,gg)
var oFC=_mz(z,'view',['class',14,'style',1],[],oBC,xAC,gg)
_(hEC,oFC)
var cGC=_n('view')
_rz(z,cGC,'class',16,oBC,xAC,gg)
var oHC=_oz(z,17,oBC,xAC,gg)
_(cGC,oHC)
_(hEC,cGC)
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=2
_2z(z,11,o0B,e,s,gg,b9B,'item','index','index')
_(t7B,e8B)
_(h1B,t7B)
_(cZB,h1B)
}
cZB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/header/index.wxml'] = [$gwx6_XC_3, './dz-async/components/gnc/components/header/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/header/index.wxml'] = $gwx6_XC_3( './dz-async/components/gnc/components/header/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/gnc/components/header/index.wxss'] = setCssToHead([".",[1],"shelf-header-wrapper{align-items:center;display:flex;height:",[0,88],"}\n.",[1],"header-left{align-items:center;display:flex;padding-left:",[0,20],"}\n.",[1],"header-title-icon{display:inline-block;height:",[0,40],";width:",[0,40],"}\n.",[1],"header-title{color:#111;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,36],";padding-left:",[0,34],"}\n.",[1],"header-right{flex:1;padding-right:",[0,40],";text-align:right}\n.",[1],"shelf-tag-item{display:inline-block;padding-left:",[0,20],"}\n.",[1],"shelf-tag-item:first-child{padding-left:0}\n.",[1],"item-icon{display:inline-block;height:",[0,20],";width:",[0,20],"}\n.",[1],"item-desc{color:#ccc;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],"}\n",],undefined,{path:"./dz-async/components/gnc/components/header/index.wxss"});
}$gwx6_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_4 || [];
function gz$gwx6_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'shelf-filter-nav-'],[[2,'?:'],[[2,'==='],[[7],[3,'level']],[1,1]],[1,'first'],[1,'second']]])
Z([3,'true'])
Z([3,'index'])
Z([[7],[3,'shelfNavTags']])
Z([3,'item.navTagId'])
Z([3,'selectCatalog'])
Z([a,[3,'item-'],z[0][2],[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'selected']],[[2,'==='],[[7],[3,'channel']],[1,'dp']]],[1,'selected-dp'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'selected']],[[2,'==='],[[7],[3,'channel']],[1,'mt']]],[1,'selected-mt'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_4=true;
var x=['./dz-async/components/gnc/components/nav/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_4_1()
var aJC=_mz(z,'scroll-view',['class',0,'scrollX',1],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_mz(z,'view',['bindtap',5,'class',1,'data-nav',2],[],oNC,bMC,gg)
var cRC=_oz(z,8,oNC,bMC,gg)
_(fQC,cRC)
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=2
_2z(z,3,eLC,e,s,gg,tKC,'item','index','item.navTagId')
_(r,aJC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/nav/index.wxml'] = [$gwx6_XC_4, './dz-async/components/gnc/components/nav/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/nav/index.wxml'] = $gwx6_XC_4( './dz-async/components/gnc/components/nav/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/gnc/components/nav/index.wxss'] = setCssToHead([".",[1],"shelf-filter-nav-first{border-bottom:1px solid #e1e1e1;overflow-x:scroll;overflow-y:hidden;padding-left:",[0,40],";padding-right:",[0,40],";white-space:nowrap}\n.",[1],"shelf-filter-nav-first::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"item-first{color:#111;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,32],";height:",[0,58],";letter-spacing:0;margin-left:",[0,46],";padding-top:",[0,26],";white-space:nowrap}\n.",[1],"item-first:first-child{margin-left:0}\n.",[1],"item-first.",[1],"selected-dp{border-bottom:",[0,5]," solid transparent;border-image:linear-gradient(90deg,#ff3f27,#ffb76c);border-image-slice:0 0 10 0;color:#f63}\n.",[1],"item-first.",[1],"selected-dp,.",[1],"item-first.",[1],"selected-mt{font-family:PingFangSC-Semibold;padding-bottom:0}\n.",[1],"item-first.",[1],"selected-mt{border-bottom:2px solid transparent;border-image:linear-gradient(90deg,#01d89c,#00c4b0);border-image-slice:0 0 10 0;color:#00bbbc}\n.",[1],"shelf-filter-nav-second{overflow-x:scroll;overflow-y:hidden;padding:",[0,20]," ",[0,20]," 0 ",[0,34],";white-space:nowrap}\n.",[1],"shelf-filter-nav-second::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"item-second{background:#f0f0f0;border-radius:",[0,28],";color:#111;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,26],";letter-spacing:0;line-height:",[0,28],";margin-bottom:",[0,10],";margin-left:",[0,10],";padding:",[0,14]," ",[0,28],";text-align:center;width:fit-content}\n.",[1],"item-second.",[1],"selected-mt{background:rgba(0,187,188,.1);color:#00bbbc}\n.",[1],"item-second.",[1],"selected-dp{background:rgba(255,102,51,.1);color:#f63}\n",],undefined,{path:"./dz-async/components/gnc/components/nav/index.wxss"});
}$gwx6_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_5 || [];
function gz$gwx6_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shelf-content-wrapper'])
Z([3,'index'])
Z([[7],[3,'products']])
Z(z[1])
Z([3,'goToProductDetail'])
Z([3,'shelf-product-item-wrapper'])
Z([[7],[3,'item']])
Z([3,'product-item-pic-wrapper'])
Z([[6],[[7],[3,'item']],[3,'latestSaleDesc']])
Z([3,'pic-latestSaleDesc'])
Z([3,'icon-time'])
Z([1,'https://p1.meituan.net/ktv/2f458961-c0bb-45a7-9c59-937a1ec625fe.png@500h_500w_2e_1l'])
Z([3,'content'])
Z([a,[[6],[[7],[3,'item']],[3,'latestSaleDesc']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'picDesc']],[[6],[[6],[[7],[3,'item']],[3,'picDesc']],[3,'productPicDesc']]])
Z([3,'product-item-pic-picDesc'])
Z([a,[3,'background-image:linear-gradient('],[[6],[[6],[[7],[3,'item']],[3,'picDesc']],[3,'bgBeginColor']],[3,', '],[[6],[[6],[[7],[3,'item']],[3,'picDesc']],[3,'bgEndColor']],[3,'); color: '],[[6],[[6],[[7],[3,'item']],[3,'picDesc']],[3,'descColor']]])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'picDesc']],[3,'productPicDesc']]])
Z([3,'product-item-pic'])
Z([a,[3,'background:url('],[[6],[[7],[3,'item']],[3,'productPic']],[3,') no-repeat;background-size: cover;padding-bottom:'],[[2,'?:'],[[2,'!'],[[2,'!'],[[7],[3,'picAspectRatio']]]],[[2,'*'],[[2,'/'],[1,1],[[7],[3,'picAspectRatio']]],[1,100]],[1,67]],[3,'%']])
Z([a,[3,'product-item-content '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'productLineCount']],[1,4]],[1,'displayFour'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'productLineCount']],[1,2]],[1,'displayTwo'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'productLineCount']],[1,5]],[1,'displayFive'],[1,'']]])
Z([3,'product-item-title-wrapper'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'titleDesc']],[[2,'&&'],[[6],[[7],[3,'item']],[3,'normalTags']],[[2,'!'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'normalTags']],[3,'length']]]]]])
Z([a,[3,'product-item-subtitle-wrapper '],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'dp'],[1,'']],z[20][3],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'mt']],[1,'mt'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'titleDesc']])
Z([3,'product-item-subtitle'])
Z([a,[[6],[[7],[3,'item']],[3,'titleDesc']],[3,' ']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subTitleTags']],[[6],[[6],[[7],[3,'item']],[3,'subTitleTags']],[3,'desc']]])
Z([3,'subtitle-tag'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'subTitleTags']],[3,'desc']],z[27][2]])
Z([3,'product-item-tag-wrapper'])
Z(z[1])
Z([3,'tag'])
Z([[6],[[7],[3,'item']],[3,'normalTags']])
Z(z[1])
Z([a,[3,'product-item-tag '],[[2,'?:'],[[6],[[7],[3,'tag']],[3,'highlight']],[1,'highlight'],[1,'']]])
Z([a,[[6],[[7],[3,'tag']],[3,'desc']]])
Z([a,[3,'product-item-price-wrapper '],z[24][2],z[20][3],z[24][4]])
Z([3,'product-item-salePrice'])
Z([3,'¥'])
Z([3,'product-item-salePrice-span'])
Z([a,[[6],[[7],[3,'item']],[3,'salePrice']]])
Z([[6],[[7],[3,'item']],[3,'marketPrice']])
Z([3,'product-item-marketPrice'])
Z(z[40])
Z([3,'product-item-marketPrice-span'])
Z([a,[[6],[[7],[3,'item']],[3,'marketPrice']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'discountTags']],[[6],[[6],[[7],[3,'item']],[3,'discountTags']],[3,'desc']]])
Z([3,'product-item-price-tag'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'discountTags']],[3,'desc']]])
Z([3,'product-item-assist-inform-wrapper'])
Z([[6],[[7],[3,'item']],[3,'saleDesc']])
Z([3,'product-item-saleDesc'])
Z([a,[[6],[[7],[3,'item']],[3,'saleDesc']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_5=true;
var x=['./dz-async/components/gnc/components/product/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_5_1()
var oTC=_n('view')
_rz(z,oTC,'class',0,e,s,gg)
var cUC=_v()
_(oTC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'view',['bindtap',4,'class',1,'data-product',2],[],aXC,lWC,gg)
var o2C=_n('view')
_rz(z,o2C,'class',7,aXC,lWC,gg)
var x3C=_v()
_(o2C,x3C)
if(_oz(z,8,aXC,lWC,gg)){x3C.wxVkey=1
var f5C=_n('view')
_rz(z,f5C,'class',9,aXC,lWC,gg)
var c6C=_mz(z,'image',['class',10,'src',1],[],aXC,lWC,gg)
_(f5C,c6C)
var h7C=_n('view')
_rz(z,h7C,'class',12,aXC,lWC,gg)
var o8C=_oz(z,13,aXC,lWC,gg)
_(h7C,o8C)
_(f5C,h7C)
_(x3C,f5C)
}
var o4C=_v()
_(o2C,o4C)
if(_oz(z,14,aXC,lWC,gg)){o4C.wxVkey=1
var c9C=_mz(z,'view',['class',15,'style',1],[],aXC,lWC,gg)
var o0C=_oz(z,17,aXC,lWC,gg)
_(c9C,o0C)
_(o4C,c9C)
}
var lAD=_mz(z,'view',['class',18,'style',1],[],aXC,lWC,gg)
_(o2C,lAD)
x3C.wxXCkey=1
x3C.wxXCkey=3
o4C.wxXCkey=1
_(b1C,o2C)
var aBD=_n('view')
_rz(z,aBD,'class',20,aXC,lWC,gg)
var eDD=_n('view')
_rz(z,eDD,'class',21,aXC,lWC,gg)
var bED=_oz(z,22,aXC,lWC,gg)
_(eDD,bED)
_(aBD,eDD)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,23,aXC,lWC,gg)){tCD.wxVkey=1
var oFD=_n('view')
_rz(z,oFD,'class',24,aXC,lWC,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,25,aXC,lWC,gg)){xGD.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',26,aXC,lWC,gg)
var cJD=_oz(z,27,aXC,lWC,gg)
_(oHD,cJD)
var fID=_v()
_(oHD,fID)
if(_oz(z,28,aXC,lWC,gg)){fID.wxVkey=1
var hKD=_n('view')
_rz(z,hKD,'class',29,aXC,lWC,gg)
var oLD=_oz(z,30,aXC,lWC,gg)
_(hKD,oLD)
_(fID,hKD)
}
fID.wxXCkey=1
_(xGD,oHD)
}
else{xGD.wxVkey=2
var cMD=_n('view')
_rz(z,cMD,'class',31,aXC,lWC,gg)
var oND=_v()
_(cMD,oND)
var lOD=function(tQD,aPD,eRD,gg){
var oTD=_n('view')
_rz(z,oTD,'class',36,tQD,aPD,gg)
var xUD=_oz(z,37,tQD,aPD,gg)
_(oTD,xUD)
_(eRD,oTD)
return eRD
}
oND.wxXCkey=2
_2z(z,34,lOD,aXC,lWC,gg,oND,'tag','index','index')
_(xGD,cMD)
}
xGD.wxXCkey=1
_(tCD,oFD)
}
var oVD=_n('view')
_rz(z,oVD,'class',38,aXC,lWC,gg)
var hYD=_n('view')
_rz(z,hYD,'class',39,aXC,lWC,gg)
var oZD=_oz(z,40,aXC,lWC,gg)
_(hYD,oZD)
var c1D=_n('view')
_rz(z,c1D,'class',41,aXC,lWC,gg)
var o2D=_oz(z,42,aXC,lWC,gg)
_(c1D,o2D)
_(hYD,c1D)
_(oVD,hYD)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,43,aXC,lWC,gg)){fWD.wxVkey=1
var l3D=_n('view')
_rz(z,l3D,'class',44,aXC,lWC,gg)
var a4D=_oz(z,45,aXC,lWC,gg)
_(l3D,a4D)
var t5D=_n('view')
_rz(z,t5D,'class',46,aXC,lWC,gg)
var e6D=_oz(z,47,aXC,lWC,gg)
_(t5D,e6D)
_(l3D,t5D)
_(fWD,l3D)
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,48,aXC,lWC,gg)){cXD.wxVkey=1
var b7D=_n('view')
_rz(z,b7D,'class',49,aXC,lWC,gg)
var o8D=_oz(z,50,aXC,lWC,gg)
_(b7D,o8D)
_(cXD,b7D)
}
fWD.wxXCkey=1
cXD.wxXCkey=1
_(aBD,oVD)
var x9D=_n('view')
_rz(z,x9D,'class',51,aXC,lWC,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,52,aXC,lWC,gg)){o0D.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',53,aXC,lWC,gg)
var cBE=_oz(z,54,aXC,lWC,gg)
_(fAE,cBE)
_(o0D,fAE)
}
o0D.wxXCkey=1
_(aBD,x9D)
tCD.wxXCkey=1
_(b1C,aBD)
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=4
_2z(z,2,oVC,e,s,gg,cUC,'item','index','index')
_(r,oTC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/components/product/index.wxml'] = [$gwx6_XC_5, './dz-async/components/gnc/components/product/index.wxml'];else __wxAppCode__['dz-async/components/gnc/components/product/index.wxml'] = $gwx6_XC_5( './dz-async/components/gnc/components/product/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/gnc/components/product/index.wxss'] = setCssToHead([".",[1],"shelf-content-wrapper{margin:auto ",[0,26],"}\n.",[1],"shelf-product-item-wrapper{border:",[0,2]," solid #e1e1e1;border-radius:",[0,20],";box-sizing:border-box;display:inline-block;margin:2%;vertical-align:middle;width:",[0,320],"}\n.",[1],"product-item-pic-wrapper{position:relative}\n.",[1],"pic-latestSaleDesc{background-image:linear-gradient(270deg,transparent 1%,rgba(0,0,0,.6) 26%,rgba(0,0,0,.6) 99%);bottom:0;height:",[0,30],";position:absolute;width:",[0,240],"}\n.",[1],"icon-time{background-position:50%;background-repeat:no-repeat;background-size:contain;height:",[0,18],";left:",[0,16],";margin-top:",[0,-9],";position:absolute;top:50%;width:",[0,18],"}\n.",[1],"content{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";left:",[0,42],";position:absolute;top:",[0,4],"}\n.",[1],"product-item-pic{background:50% no-repeat;border-radius:",[0,20],";border-bottom-left-radius:0;border-bottom-right-radius:0}\n.",[1],"product-item-pic-picDesc{border-radius:",[0,20],";border-bottom-left-radius:0;border-top-right-radius:0;height:",[0,32],";line-height:",[0,32],";padding-left:",[0,16],";padding-right:",[0,16],";position:absolute;top:0}\n.",[1],"product-item-content{height:",[0,128],";padding:",[0,24]," ",[0,30]," ",[0,24]," ",[0,24],"}\n.",[1],"product-item-content.",[1],"displayFour{height:",[0,168],"}\n.",[1],"product-item-content.",[1],"displayTwo{height:",[0,84],"}\n.",[1],"product-item-content.",[1],"displayFive{height:",[0,216],"}\n.",[1],"product-item-title-wrapper{color:#222;font-family:PingFangSC-Medium;font-size:",[0,30],";letter-spacing:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"product-item-subtitle-wrapper{align-items:center;color:#777;flex-flow:wrap;font-family:PingFangSC-Regular;margin-top:",[0,4],";overflow:hidden}\n.",[1],"product-item-subtitle,.",[1],"product-item-subtitle-wrapper{display:flex;font-size:",[0,24],";height:",[0,36],"}\n.",[1],"subtitle-tag{border:",[0,2]," solid;border-radius:",[0,4],";display:inline-block;flex:1;font-size:",[0,20],";height:",[0,26],";line-height:",[0,26],";margin-left:",[0,8],";padding:",[0,0]," ",[0,8],"}\n.",[1],"product-item-tag-wrapper{height:",[0,34],"}\n.",[1],"product-item-tag{border-left:",[0,2]," solid #e5e5e5;color:#777;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,30],";padding-left:",[0,4],"}\n.",[1],"product-item-tag:first-child{border-left:none;padding-right:",[0,4],"}\n.",[1],"product-item-subtitle-wrapper.",[1],"dp .",[1],"product-item-tag.",[1],"highlight{color:#f63}\n.",[1],"product-item-subtitle-wrapper.",[1],"dp .",[1],"subtitle-tag{border-color:rgba(255,102,51,.6);color:#f63}\n.",[1],"product-item-subtitle-wrapper.",[1],"mt .",[1],"product-item-tag.",[1],"highlight{color:#00bbbc}\n.",[1],"product-item-subtitle-wrapper.",[1],"mt .",[1],"subtitle-tag{border-color:#00bbbc;color:#00bbbc}\n.",[1],"product-item-price-wrapper{align-items:center;display:flex;flex-flow:wrap;height:",[0,30],";line-height:",[0,30],";margin-top:",[0,10],";overflow:hidden}\n.",[1],"product-item-salePrice{display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:700;line-height:",[0,30],"}\n.",[1],"product-item-salePrice-span{display:inline-block;padding-left:",[0,5],"}\n.",[1],"product-item-marketPrice{color:#777;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,24],";margin-left:",[0,10],";margin-top:",[0,4],"}\n.",[1],"product-item-marketPrice-span{display:inline-block;text-decoration:line-through}\n.",[1],"product-item-price-tag{border:",[0,2]," solid;border-radius:",[0,4],";display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],";height:",[0,22],";line-height:",[0,24],";margin-left:",[0,8],";padding:",[0,2]," ",[0,8],"}\n.",[1],"product-item-price-tag,.",[1],"product-item-price-wrapper.",[1],"dp .",[1],"product-item-salePrice{border-color:rgba(255,102,51,.6);color:#f63}\n.",[1],"product-item-price-tag,.",[1],"product-item-price-wrapper.",[1],"mt .",[1],"product-item-salePrice{border-color:#00bbbc;color:#00bbbc}\n.",[1],"product-item-assist-inform-wrapper{margin-top:",[0,16],"}\n.",[1],"product-item-saleDesc{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],"}\n",],undefined,{path:"./dz-async/components/gnc/components/product/index.wxss"});
}$gwx6_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_6 || [];
function gz$gwx6_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrollShelf'])
Z([3,'scrollToLower'])
Z([a,[3,'general-product-shelf '],[[2,'?:'],[[7],[3,'isListPage']],[1,'listpage'],[1,'']]])
Z([[7],[3,'topNum']])
Z([3,'true'])
Z([3,'50rpx'])
Z([3,'index'])
Z([[7],[3,'currentProductList']])
Z(z[6])
Z([3,'general-product-shelf-item'])
Z([[7],[3,'isListPage']])
Z([[7],[3,'navData']])
Z([a,[3,'shelf-filter-nav-wrapper '],[[2,'?:'],[[7],[3,'navBarFixed']],[1,'navBarFixed'],[1,'']]])
Z([[2,'==='],[[7],[3,'shelfNavLevel']],[1,1]])
Z([3,'shelf-filter-one-level'])
Z([3,'selectFirstCatalog'])
Z([[7],[3,'channel']])
Z(z[10])
Z([1,2])
Z([[7],[3,'shelfNavTags']])
Z([3,'shelf-filter-two-level'])
Z(z[15])
Z(z[16])
Z([1,1])
Z(z[19])
Z([[2,'>'],[[6],[[6],[[7],[3,'currentCatalog']],[3,'childNavTags']],[3,'length']],[1,2]])
Z([3,'selectSecondCatalog'])
Z(z[16])
Z(z[18])
Z([[6],[[7],[3,'currentCatalog']],[3,'childNavTags']])
Z([3,'goToProductDetail'])
Z(z[16])
Z([[7],[3,'picAspectRatio']])
Z([[6],[[7],[3,'item']],[3,'productLineCount']])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([[2,'!'],[[7],[3,'isListPage']]])
Z([3,'goToMoreProducts'])
Z(z[16])
Z([[7],[3,'currentNavTagId']])
Z([[6],[[7],[3,'item']],[3,'moreRedirectText']])
Z([[7],[3,'poiid']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_6=true;
var x=['./dz-async/components/gnc/entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_6_1()
var oDE=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'class',1,'scrollTop',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var cEE=_v()
_(oDE,cEE)
var oFE=function(aHE,lGE,tIE,gg){
var bKE=_n('view')
_rz(z,bKE,'class',9,aHE,lGE,gg)
var xME=_mz(z,'header',['isListPage',10,'navData',1],[],aHE,lGE,gg)
_(bKE,xME)
var oNE=_n('view')
_rz(z,oNE,'class',12,aHE,lGE,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,13,aHE,lGE,gg)){fOE.wxVkey=1
var cPE=_n('view')
_rz(z,cPE,'class',14,aHE,lGE,gg)
var hQE=_mz(z,'nav',['bind:selectCatalog',15,'channel',1,'isListPage',2,'level',3,'shelfNavTags',4],[],aHE,lGE,gg)
_(cPE,hQE)
_(fOE,cPE)
}
else{fOE.wxVkey=2
var oRE=_n('view')
_rz(z,oRE,'class',20,aHE,lGE,gg)
var oTE=_mz(z,'nav',['bind:selectCatalog',21,'channel',1,'level',2,'shelfNavTags',3],[],aHE,lGE,gg)
_(oRE,oTE)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,25,aHE,lGE,gg)){cSE.wxVkey=1
var lUE=_mz(z,'nav',['bind:selectCatalog',26,'channel',1,'level',2,'shelfNavTags',3],[],aHE,lGE,gg)
_(cSE,lUE)
}
cSE.wxXCkey=1
cSE.wxXCkey=3
_(fOE,oRE)
}
fOE.wxXCkey=1
fOE.wxXCkey=3
fOE.wxXCkey=3
_(bKE,oNE)
var aVE=_mz(z,'product',['bind:goToProductDetail',30,'channel',1,'picAspectRatio',2,'productLineCount',3,'products',4],[],aHE,lGE,gg)
_(bKE,aVE)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,35,aHE,lGE,gg)){oLE.wxVkey=1
var tWE=_mz(z,'footer',['bind:goToMoreProducts',36,'channel',1,'currentNavTagId',2,'moreRedirectText',3,'poiid',4,'product',5],[],aHE,lGE,gg)
_(oLE,tWE)
}
oLE.wxXCkey=1
oLE.wxXCkey=3
_(tIE,bKE)
return tIE
}
cEE.wxXCkey=4
_2z(z,7,oFE,e,s,gg,cEE,'item','index','index')
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/gnc/entry/index.wxml'] = [$gwx6_XC_6, './dz-async/components/gnc/entry/index.wxml'];else __wxAppCode__['dz-async/components/gnc/entry/index.wxml'] = $gwx6_XC_6( './dz-async/components/gnc/entry/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/gnc/entry/index.wxss'] = setCssToHead([".",[1],"general-product-shelf{background:#fff;padding-bottom:",[0,20],"}\n.",[1],"general-product-shelf.",[1],"listpage{height:100vh}\n.",[1],"shelf-filter-nav-wrapper.",[1],"navBarFixed{background:#fff;left:0;padding-bottom:",[0,20],";position:fixed;right:0;top:0;z-index:999}\n.",[1],"general-product-shelf .",[1],"shelf-filter-one-level .",[1],"shelf-filter-nav-second{padding:0 0 0 ",[0,20],"}\n",],undefined,{path:"./dz-async/components/gnc/entry/index.wxss"});
}$gwx6_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_7 || [];
function gz$gwx6_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'close'])
Z([3,'true'])
Z([3,'virtual-phone-full'])
Z([[7],[3,'modelShow']])
Z([1,false])
Z([a,[3,'virtual-phone-model '],[[2,'?:'],[[7],[3,'modelShowStyle']],[1,'animate__fadeInUp'],[1,'animate__fadeOutDown']],[3,'  '],[[2,'?:'],[[2,'==='],[[7],[3,'platform']],[1,'meituan']],[1,'meituan'],[1,'']]])
Z(z[1])
Z([a,[3,'virtual-phone-close-icon  '],z[6][4]])
Z([3,'https://p0.meituan.net/ingee/d1de7c67ddf4e9021e9f11a49faa010a975.png'])
Z([3,'virtual-phone-title'])
Z([a,[[7],[3,'title']]])
Z([3,'virtual-phone-sub-title'])
Z([a,[[7],[3,'subTitle']]])
Z([[2,'!'],[[7],[3,'isEdit']]])
Z([3,'virtual-phone-number'])
Z([a,[[2,'||'],[[7],[3,'phonenumber']],[[7],[3,'userPhoneEmptyPrompt']]],[3,' ']])
Z([3,'edit'])
Z([3,'virtual-phone-number-edit'])
Z([3,'https://p0.meituan.net/scarlett/30b5f2eb72bd324bf4fabe065ab2ea7a1359.png'])
Z([3,'virtual-phone-number-input'])
Z([[7],[3,'isEdit']])
Z([a,[3,'virtual-phone-input'],[[2,'?:'],[[2,'==='],[[7],[3,'platform']],[1,'meituan']],[1,'-mt'],[1,'']]])
Z([1,true])
Z([[7],[3,'phonenumber']])
Z([3,'[0-9]*'])
Z([3,'number'])
Z([[7],[3,'promptUnderUserPhone']])
Z([3,'virtual-phone-des'])
Z([a,[[7],[3,'promptUnderUserPhone']]])
Z([[2,'&&'],[[7],[3,'remark']],[[2,'>'],[[6],[[7],[3,'remark']],[3,'length']],[1,0]]])
Z([3,'service-promise-remark'])
Z([3,'idx'])
Z([3,'itemName'])
Z([[7],[3,'remark']])
Z([3,'virtual-phone-notify'])
Z([a,[[7],[3,'itemName']],z[16][2]])
Z([3,'dialNormalNumber'])
Z([a,[[2,'?:'],[[7],[3,'isValidate']],[1,'virtual-phone-call'],[1,'virtual-phone-call isValidate']],[3,' '],z[6][4]])
Z([a,[[7],[3,'btnText']]])
Z([[7],[3,'hasBackupPhone']])
Z([a,[3,'backup-phone-number '],[[2,'?:'],[[7],[3,'isEdit']],[1,'normal-bottom'],[1,'safe-bottom']]])
Z([3,'backup-phone-number-prefix'])
Z([a,[[6],[[7],[3,'shopBackupPhonePromptVO']],[3,'prompt']]])
Z([3,'dialBackupNumber'])
Z([3,'backup-phone-number-action'])
Z([a,[[6],[[7],[3,'shopBackupPhonePromptVO']],[3,'clickText']]])
Z([[7],[3,'messageShow']])
Z(z[5])
Z([a,[3,'virtual-phone-message-model  '],[[2,'?:'],[[7],[3,'messageShowStyle']],[1,'animate__fadeInUp'],[1,'animate__fadeOutDown']],z[38][2],z[6][4]])
Z([a,[3,'virtual-phone-message-title '],z[6][4]])
Z([3,'虚拟号服务暂停'])
Z([a,[3,'virtual-phone-message-content '],z[6][4]])
Z([3,'虚拟号服务不稳定，号码保护暂不可用， 您可用真实号码继续呼叫'])
Z([3,'virtual-phone-message-btn-group'])
Z(z[1])
Z([a,[3,'virtual-phone-message-btn '],z[6][4]])
Z([3,'取消'])
Z([3,'continue'])
Z([a,[3,'virtual-phone-message-btn active '],z[6][4]])
Z([3,'继续呼叫'])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_7=true;
var x=['./dz-async/components/miniprogram-virtual-number/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_7_1()
var bYE=_v()
_(r,bYE)
if(_oz(z,0,e,s,gg)){bYE.wxVkey=1
var oZE=_mz(z,'view',['catchtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,4,e,s,gg)){x1E.wxVkey=1
var f3E=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var o8E=_mz(z,'image',['catchtap',7,'class',1,'src',2],[],e,s,gg)
_(f3E,o8E)
var l9E=_n('view')
_rz(z,l9E,'class',10,e,s,gg)
var a0E=_oz(z,11,e,s,gg)
_(l9E,a0E)
_(f3E,l9E)
var tAF=_n('view')
_rz(z,tAF,'class',12,e,s,gg)
var eBF=_oz(z,13,e,s,gg)
_(tAF,eBF)
_(f3E,tAF)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,14,e,s,gg)){c4E.wxVkey=1
var bCF=_n('view')
_rz(z,bCF,'class',15,e,s,gg)
var oDF=_oz(z,16,e,s,gg)
_(bCF,oDF)
var xEF=_mz(z,'image',['catchtap',17,'class',1,'src',2],[],e,s,gg)
_(bCF,xEF)
_(c4E,bCF)
}
var oFF=_n('view')
_rz(z,oFF,'class',20,e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,21,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'input',['class',22,'focus',1,'value',2,'pattern',3,'type',4],[],e,s,gg)
cHF.rawAttr={"model:value":"{{phonenumber}}",};_(fGF,cHF)
}
fGF.wxXCkey=1
_(f3E,oFF)
var h5E=_v()
_(f3E,h5E)
if(_oz(z,27,e,s,gg)){h5E.wxVkey=1
var hIF=_n('view')
_rz(z,hIF,'class',28,e,s,gg)
var oJF=_oz(z,29,e,s,gg)
_(hIF,oJF)
_(h5E,hIF)
}
var o6E=_v()
_(f3E,o6E)
if(_oz(z,30,e,s,gg)){o6E.wxVkey=1
var cKF=_n('view')
_rz(z,cKF,'class',31,e,s,gg)
var oLF=_v()
_(cKF,oLF)
var lMF=function(tOF,aNF,ePF,gg){
var oRF=_n('view')
_rz(z,oRF,'class',35,tOF,aNF,gg)
var xSF=_oz(z,36,tOF,aNF,gg)
_(oRF,xSF)
_(ePF,oRF)
return ePF
}
oLF.wxXCkey=2
_2z(z,34,lMF,e,s,gg,oLF,'itemName','idx','')
_(o6E,cKF)
}
var oTF=_mz(z,'view',['catchtap',37,'class',1],[],e,s,gg)
var fUF=_oz(z,39,e,s,gg)
_(oTF,fUF)
_(f3E,oTF)
var c7E=_v()
_(f3E,c7E)
if(_oz(z,40,e,s,gg)){c7E.wxVkey=1
var cVF=_n('view')
_rz(z,cVF,'class',41,e,s,gg)
var hWF=_n('text')
_rz(z,hWF,'class',42,e,s,gg)
var oXF=_oz(z,43,e,s,gg)
_(hWF,oXF)
_(cVF,hWF)
var cYF=_mz(z,'text',['bindtap',44,'class',1],[],e,s,gg)
var oZF=_oz(z,46,e,s,gg)
_(cYF,oZF)
_(cVF,cYF)
_(c7E,cVF)
}
c4E.wxXCkey=1
c4E.wxXCkey=3
h5E.wxXCkey=1
o6E.wxXCkey=1
c7E.wxXCkey=1
_(x1E,f3E)
}
var o2E=_v()
_(oZE,o2E)
if(_oz(z,47,e,s,gg)){o2E.wxVkey=1
var l1F=_mz(z,'view',['catchtap',48,'class',1],[],e,s,gg)
var a2F=_n('view')
_rz(z,a2F,'class',50,e,s,gg)
var t3F=_oz(z,51,e,s,gg)
_(a2F,t3F)
_(l1F,a2F)
var e4F=_n('view')
_rz(z,e4F,'class',52,e,s,gg)
var b5F=_oz(z,53,e,s,gg)
_(e4F,b5F)
_(l1F,e4F)
var o6F=_n('view')
_rz(z,o6F,'class',54,e,s,gg)
var x7F=_mz(z,'view',['catchtap',55,'class',1],[],e,s,gg)
var o8F=_oz(z,57,e,s,gg)
_(x7F,o8F)
_(o6F,x7F)
var f9F=_mz(z,'view',['catchtap',58,'class',1],[],e,s,gg)
var c0F=_oz(z,60,e,s,gg)
_(f9F,c0F)
_(o6F,f9F)
_(l1F,o6F)
_(o2E,l1F)
}
x1E.wxXCkey=1
x1E.wxXCkey=3
o2E.wxXCkey=1
_(bYE,oZE)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/components/miniprogram-virtual-number/index.wxml'] = [$gwx6_XC_7, './dz-async/components/miniprogram-virtual-number/index.wxml'];else __wxAppCode__['dz-async/components/miniprogram-virtual-number/index.wxml'] = $gwx6_XC_7( './dz-async/components/miniprogram-virtual-number/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/miniprogram-virtual-number/index.wxss'] = setCssToHead([".",[1],"virtual-phone-full{background:rgba(0,0,0,.6);bottom:0;left:0;overflow:hidden;position:fixed;right:0;top:0;z-index:1002}\n.",[1],"virtual-phone-model{background-color:#fff;border-radius:",[0,40]," ",[0,40]," 0 0;bottom:0;color:#111;min-height:",[0,54],";position:fixed;text-align:center;width:100%;z-index:1003}\n.",[1],"virtual-phone-model.",[1],"meituan{border-radius:",[0,20]," ",[0,20]," 0 0}\n.",[1],"virtual-phone-close-icon{height:",[0,20],";position:absolute;right:",[0,40],";top:",[0,56],";width:",[0,20],"}\n.",[1],"virtual-phone-close-icon.",[1],"meituan{height:",[0,25.1],";right:",[0,39.4],";top:",[0,35.3],";width:",[0,25.1],"}\n.",[1],"virtual-phone-title{color:#222;font-family:PingFangSC-Medium;font-size:",[0,38],";font-weight:500;margin:",[0,40]," 0 ",[0,14],"}\n.",[1],"virtual-phone-sub-title{color:#222;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:500;margin:0 ",[0,30],";text-align:left}\n.",[1],"virtual-phone-number{color:#111;font-family:MEITUANTYPE-BOLD;font-size:",[0,48],";line-height:",[0,84],";margin-bottom:",[0,10],"}\n.",[1],"virtual-phone-number-input{display:flex;justify-content:center}\n.",[1],"virtual-phone-number-edit{height:",[0,40],";margin-left:",[0,8],";width:",[0,40],"}\n.",[1],"virtual-phone-input,.",[1],"virtual-phone-input-mt{-webkit-appearance:none;-moz-appearance:none;border:",[0,0],";border-bottom:",[0,2]," solid #f9f9f9;caret-color:#f63;color:#111;font-family:MEITUANTYPE-BOLD;font-size:",[0,48],";height:",[0,84],";margin-bottom:",[0,10],";outline-style:none;text-align:center;width:",[0,400],"}\n.",[1],"virtual-phone-input-mt{caret-color:#ffd100}\n.",[1],"virtual-phone-des{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";margin-bottom:",[0,30],"}\n.",[1],"service-promise-remark{background:#f6f6f6;border-radius:",[0,8],";margin:0 ",[0,30]," ",[0,30],";padding:",[0,20]," ",[0,30],"}\n.",[1],"virtual-phone-notify{color:#777;font-size:",[0,24],";line-height:",[0,37],";text-align:left}\n.",[1],"virtual-phone-call,.",[1],"virtual-phone-notify{font-family:PingFangSC-Regular;font-weight:400}\n.",[1],"virtual-phone-call{align-items:center;background:#f63;border:",[0,2]," solid #f63;border-radius:",[0,100],";color:#fff;display:flex;font-size:",[0,30],";height:",[0,80],";justify-content:center;margin-bottom:",[0,30],";margin-left:",[0,40],";margin-right:",[0,40],"}\n.",[1],"virtual-phone-call.",[1],"meituan{background:linear-gradient(135deg,#ffd000,#ffbd00);border:",[0,0],";border-radius:",[0,16],"}\n.",[1],"virtual-phone-call.",[1],"isValidate{background:rgba(255,102,51,.4);border-color:#ffc2ad}\n.",[1],"virtual-phone-call.",[1],"isValidate.",[1],"meituan{background:#fff2cc;border-color:#fff2cc;color:#908a76}\n.",[1],"virtual-phone-message-model{background:#fff;border-radius:",[0,40],";box-sizing:border-box;margin-left:calc(50% - ",[0,280],");padding:",[0,50]," ",[0,40]," ",[0,61],";position:fixed;text-align:center;top:calc(50% - ",[0,178],");width:",[0,560],"}\n.",[1],"virtual-phone-message-model.",[1],"meituan{box-sizing:border-box;margin-left:calc(50% - ",[0,310],");padding:",[0,54]," ",[0,30]," ",[0,44],";top:calc(50% - ",[0,185],");width:",[0,620],"}\n.",[1],"virtual-phone-message-title{color:#111;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;letter-spacing:",[0,0],";line-height:",[0,45],";margin-bottom:",[0,13],";text-align:center}\n.",[1],"virtual-phone-message-title.",[1],"meituan{font-size:",[0,36],";line-height:",[0,50],";margin-bottom:",[0,12],"}\n.",[1],"virtual-phone-message-content{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:",[0,0],";line-height:",[0,33],";margin-bottom:",[0,42],";text-align:center}\n.",[1],"virtual-phone-message-content.",[1],"meituan{color:#888;margin-bottom:",[0,55],";margin-left:",[0,40],";margin-right:",[0,40],"}\n.",[1],"virtual-phone-message-btn-group{display:flex;justify-content:space-between}\n.",[1],"virtual-phone-message-btn{align-items:center;border:",[0,1]," solid #bbb;border-radius:",[0,100],";color:#111;display:flex;font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:400;height:",[0,80],";justify-content:center;width:",[0,230],"}\n.",[1],"virtual-phone-message-btn.",[1],"meituan{background:#f6f7f9;border:",[0,0],";border-radius:",[0,20],";color:#222;font-size:",[0,28],";height:",[0,90],";opacity:.8;width:",[0,270],"}\n.",[1],"virtual-phone-message-btn.",[1],"active{background:#f63;border-color:#f63;color:#fff}\n.",[1],"virtual-phone-message-btn.",[1],"meituan.",[1],"active{background:linear-gradient(135deg,#ffd000,#ffbd00);color:#200;font-weight:600}\n.",[1],"backup-phone-number{color:#111;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;margin-bottom:",[0,30],";text-align:center}\n.",[1],"normal-bottom{margin-bottom:",[0,30],"}\n.",[1],"safe-bottom{margin-bottom:",[0,65],"}\n.",[1],"backup-phone-number-action{color:#1890ff;margin-left:",[0,10],"}\n@keyframes fadeInUp{from{opacity:0;-webkit-transform:translate3d(0,100%,0);transform:translate3d(0,100%,0)}\nto{opacity:1;-webkit-transform:translate3d(0,0,0);transform:translate3d(0,0,0)}\n}.",[1],"animate__fadeInUp{animation-duration:.4s;-webkit-animation-name:fadeInUp;animation-name:fadeInUp}\n@keyframes fadeOutDown{from{opacity:1}\nto{opacity:0;-webkit-transform:translate3d(0,100%,0);transform:translate3d(0,100%,0)}\n}.",[1],"animate__fadeOutDown{animation-duration:.4s;-webkit-animation-name:fadeOutDown;animation-name:fadeOutDown}\n",],undefined,{path:"./dz-async/components/miniprogram-virtual-number/index.wxss"});
}__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'dz-async/components/poi-merchants-component/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,f=(C,T)=>{C||K||Z(U.moduleConfig,"title")?T(Y(X(D.moduleConfig).title)):T()},g=(C,T)=>{C||K||Z(U.moduleConfig,"subTitle")?T(Y(X(D.moduleConfig).subTitle)):T()},h=(C)=>{},e=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"head-title")},f);E("view",{},(N,C)=>{if(C)L(N,"head-right")},g);E("image",{},(N,C)=>{if(C)L(N,"arrow-icon");if(C)O(N,"src","https://p1.meituan.net/travelcube/3c9f440eff75d08284bc0f92bdbc277a625.png")},h)},j=(C,k,l,m,n,o,T,E)=>{var q=(C)=>{},r=(C,T)=>{C||K||Z(m,"name")?T(Y(X(k).name)):T()},p=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"image-icon");if(C||K||!!(Z(m,"width")||Z(m,"height"))||undefined)R.y(N,"width: "+Y(X(k).width)+"rpx; height: "+Y(X(k).height)+"rpx;");if(C||K||Z(m,"icon"))O(N,"src",X(k).icon);if(C)O(N,"mode","aspectFit")},q);E("view",{},(N,C)=>{if(C)L(N,"image-name")},r)};E("view",{},(N,C)=>{if(C)L(N,"image-item")},p)},i=(C,T,E,B,F)=>{F(X(D.moduleConfig).imageList,"name",U?Z(U.moduleConfig,"imageList"):undefined,[0,"moduleConfig","imageList"],j)},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"head-view")},e);E("view",{},(N,C)=>{if(C)L(N,"image-wrap")},i)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"card-box poi-merchants-component");if(C||K||!!U.margin||undefined)R.y(N,"margin: "+Y(D.margin)+";");if(C)O(N,"bindtap","onClick")},d)}},a=(C,T,E,B)=>{b=D.show&&D.moduleConfig?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/components/poi-merchants-component/index.wxss'] = setCssToHead([".",[1],"card-box{background-color:#fff;padding:",[0,22]," ",[0,28]," ",[0,12],"}\n.",[1],"head-view{align-items:center;display:flex;margin-bottom:",[0,30],"}\n.",[1],"head-title{color:rgba(0,0,0,.9);font-size:16px;font-weight:700;letter-spacing:0;line-height:",[0,44],"}\n.",[1],"head-right{color:rgba(0,0,0,.4);font-family:PingFangSC-Regular;font-size:12px;font-weight:400;letter-spacing:0;line-height:",[0,32],";margin-left:auto}\n.",[1],"image-wrap{display:flex;flex-wrap:wrap}\n.",[1],"image-item{flex:1 0 25%;margin-bottom:",[0,20],";text-align:center}\n.",[1],"arrow-icon{height:",[0,24],";width:",[0,24],"}\n.",[1],"image-icon{display:block;margin:auto}\n.",[1],"image-name{color:rgba(0,0,0,.9);font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,24],";margin-top:",[0,16],";text-align:center}\n",],undefined,{path:"./dz-async/components/poi-merchants-component/index.wxss"});
}$gwx6_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_8 || [];
function gz$gwx6_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'shelf-filter-nav-'],[[2,'?:'],[[2,'==='],[[7],[3,'level']],[1,1]],[1,'first'],[1,'second']]])
Z([[7],[3,'tabScrollLeft']])
Z([3,'true'])
Z([3,'index'])
Z([[7],[3,'shelfNavTags']])
Z([3,'item.filterBtnId'])
Z([3,'selectNav'])
Z([a,[3,'item-'],z[0][2],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'activeTab']],[[6],[[7],[3,'item']],[3,'filterBtnId']]],[[2,'==='],[[7],[3,'channel']],[1,'dp']]],[1,'selected-dp'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'activeTab']],[[6],[[7],[3,'item']],[3,'filterBtnId']]],[[2,'==='],[[7],[3,'channel']],[1,'mt']]],[1,'selected-mt'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[[2,'||'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'title']],[[6],[[6],[[7],[3,'item']],[3,'title']],[3,'text']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_8=true;
var x=['./dz-async/wedding-product-shelf/components/nav-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_8_1()
var oBG=_mz(z,'scroll-view',['scrollWithAnimation',-1,'class',0,'scrollLeft',1,'scrollX',1],[],e,s,gg)
var cCG=_v()
_(oBG,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_mz(z,'view',['bindtap',6,'class',1,'data-nav',2],[],aFG,lEG,gg)
var oJG=_oz(z,9,aFG,lEG,gg)
_(bIG,oJG)
_(tGG,bIG)
return tGG
}
cCG.wxXCkey=2
_2z(z,4,oDG,e,s,gg,cCG,'item','index','item.filterBtnId')
_(r,oBG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/wedding-product-shelf/components/nav-item/index.wxml'] = [$gwx6_XC_8, './dz-async/wedding-product-shelf/components/nav-item/index.wxml'];else __wxAppCode__['dz-async/wedding-product-shelf/components/nav-item/index.wxml'] = $gwx6_XC_8( './dz-async/wedding-product-shelf/components/nav-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/wedding-product-shelf/components/nav-item/index.wxss'] = setCssToHead([".",[1],"shelf-filter-nav-first{border-bottom:1px solid #e1e1e1;box-sizing:border-box;display:flex;padding-left:",[0,40],";padding-right:",[0,40],";white-space:nowrap}\n.",[1],"shelf-filter-nav-first::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"item-first{color:#111;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,32],";height:",[0,58],";letter-spacing:0;margin-left:",[0,46],";padding-top:",[0,26],";white-space:nowrap}\n.",[1],"item-first:first-child{margin-left:0}\n.",[1],"item-first.",[1],"selected-dp{border-bottom:",[0,5]," solid transparent;border-image:linear-gradient(90deg,#ff3f27,#ffb76c);border-image-slice:0 0 10 0;color:#f63}\n.",[1],"item-first.",[1],"selected-dp,.",[1],"item-first.",[1],"selected-mt{font-family:PingFangSC-Semibold;padding-bottom:0}\n.",[1],"item-first.",[1],"selected-mt{border-bottom:2px solid transparent;border-image:linear-gradient(90deg,#01d89c,#00c4b0);border-image-slice:0 0 10 0;color:#00bbbc}\n.",[1],"shelf-filter-nav-second{box-sizing:border-box;display:flex;padding:",[0,20]," ",[0,20]," 0 ",[0,34],";white-space:nowrap}\n.",[1],"shelf-filter-nav-second::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"item-second{background:#f0f0f0;border-radius:",[0,28],";color:#111;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,26],";letter-spacing:0;line-height:",[0,28],";margin-bottom:",[0,10],";margin-left:",[0,10],";padding:",[0,14]," ",[0,28],";text-align:center;width:fit-content}\n.",[1],"item-second.",[1],"selected-mt{background:rgba(0,187,188,.1);color:#00bbbc}\n.",[1],"item-second.",[1],"selected-dp{background:rgba(255,102,51,.1);color:#f63}\n",],undefined,{path:"./dz-async/wedding-product-shelf/components/nav-item/index.wxss"});
}$gwx6_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_9 || [];
function gz$gwx6_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasSecondaryNav']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'primaryNavTags']],[[6],[[7],[3,'primaryNavTags']],[3,'length']]],[[2,'>'],[[6],[[7],[3,'primaryNavTags']],[3,'length']],[1,2]]])
Z([3,'selectFirstCatalog'])
Z([[7],[3,'channel']])
Z([1,1])
Z([[7],[3,'primaryNavTags']])
Z([3,'secondaryNavTags \x26\x26 secondaryNavTags.length \x26\x26 secondaryNavTags.length \x3e 2'])
Z([3,'selectSecondCatalog'])
Z(z[3])
Z([1,2])
Z([[7],[3,'secondaryNavTags']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[9])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_9=true;
var x=['./dz-async/wedding-product-shelf/components/nav/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_9_1()
var oLG=_n('view')
var fMG=_v()
_(oLG,fMG)
if(_oz(z,0,e,s,gg)){fMG.wxVkey=1
var cNG=_n('view')
var hOG=_v()
_(cNG,hOG)
if(_oz(z,1,e,s,gg)){hOG.wxVkey=1
var cQG=_mz(z,'navItem',['bind:selectNav',2,'channel',1,'level',2,'shelfNavTags',3],[],e,s,gg)
_(hOG,cQG)
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,6,e,s,gg)){oPG.wxVkey=1
var oRG=_mz(z,'navItem',['bind:selectNav',7,'channel',1,'level',2,'shelfNavTags',3],[],e,s,gg)
_(oPG,oRG)
}
hOG.wxXCkey=1
hOG.wxXCkey=3
oPG.wxXCkey=1
oPG.wxXCkey=3
_(fMG,cNG)
}
else{fMG.wxVkey=2
var lSG=_n('view')
var aTG=_v()
_(lSG,aTG)
if(_oz(z,11,e,s,gg)){aTG.wxVkey=1
var tUG=_mz(z,'navItem',['bind:selectNav',12,'channel',1,'level',2,'shelfNavTags',3],[],e,s,gg)
_(aTG,tUG)
}
aTG.wxXCkey=1
aTG.wxXCkey=3
_(fMG,lSG)
}
fMG.wxXCkey=1
fMG.wxXCkey=3
fMG.wxXCkey=3
_(r,oLG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/wedding-product-shelf/components/nav/index.wxml'] = [$gwx6_XC_9, './dz-async/wedding-product-shelf/components/nav/index.wxml'];else __wxAppCode__['dz-async/wedding-product-shelf/components/nav/index.wxml'] = $gwx6_XC_9( './dz-async/wedding-product-shelf/components/nav/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/wedding-product-shelf/components/nav/index.wxss'] = setCssToHead([],undefined,{path:"./dz-async/wedding-product-shelf/components/nav/index.wxss"});
}$gwx6_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_10 || [];
function gz$gwx6_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModule']])
Z([3,'wedding-product-shelf-info'])
Z([3,'wedding-product-shelf-main'])
Z([3,'wedding-product-shelf-title'])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'wedding-product-shelf-tags'])
Z([3,'wedding-product-shelf-tag'])
Z([3,'buy-icon'])
Z([3,'background: url(https://p0.meituan.net/dpnewvc/c2c506fecb3e5ece3560bf8044c959251537.png) no-repeat;background-size: contain;'])
Z([3,'tag-name'])
Z([3,'随时退'])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'过期退'])
Z([3,'shelf-filter-nav-wrapper'])
Z([[2,'&&'],[[7],[3,'tabList']],[[6],[[7],[3,'tabList']],[3,'length']]])
Z([3,'changeTab'])
Z([[7],[3,'channel']])
Z([[7],[3,'lx']])
Z([[7],[3,'poi']])
Z([[7],[3,'tabList']])
Z([3,'wedding-product-shelf-list'])
Z([[7],[3,'goodsList']])
Z([[6],[[7],[3,'item']],[3,'itemId']])
Z([3,'shelves-item'])
Z(z[26])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([3,'itemTap'])
Z([3,'shelves-img-wrap'])
Z([3,'product-item-pic'])
Z([a,[3,'background:url('],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'pic']],[[6],[[6],[[7],[3,'item']],[3,'pic']],[3,'pic']]],[[6],[[6],[[6],[[7],[3,'item']],[3,'pic']],[3,'pic']],[3,'picUrl']]],[3,') no-repeat;background-size: cover;padding-bottom: 67%']])
Z([[6],[[7],[3,'item']],[3,'_activePic']])
Z([3,'shelves-tag-img'])
Z([3,'heightFix'])
Z(z[34])
Z([3,'shelves-detail-wrap'])
Z([3,'shelves-base-info-wrap'])
Z([3,'shelves-name'])
Z([[6],[[7],[3,'item']],[3,'preTitleTag']])
Z([a,[[2,'&&'],[[6],[[7],[3,'item']],[3,'preTitleTag']],[[6],[[6],[[7],[3,'item']],[3,'preTitleTag']],[3,'label']]],[3,']']])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'productTags']],[[6],[[6],[[7],[3,'item']],[3,'productTags']],[3,'length']]])
Z([3,'shelves-item-tag-wrapper'])
Z([3,'index'])
Z([3,'tag'])
Z([[6],[[7],[3,'item']],[3,'productTags']])
Z(z[46])
Z([3,'item-tag'])
Z([a,[[7],[3,'tag']]])
Z([3,'shelves-price-box'])
Z([[6],[[7],[3,'item']],[3,'salePrice']])
Z([a,[3,'cur-price '],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'dp'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'mt']],[1,'mt'],[1,'']]])
Z([3,'label'])
Z([3,'¥'])
Z([3,'price-num'])
Z([a,[[6],[[7],[3,'item']],[3,'salePrice']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'promo']],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]]],[[6],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]],[3,'name']]])
Z([3,'discounts'])
Z([a,[[6],[[6],[[6],[[7],[3,'item']],[3,'promo']],[1,0]],[3,'name']]])
Z([3,'shelves-sale-box'])
Z([[6],[[7],[3,'item']],[3,'sale']])
Z([3,'sale-box'])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'sale']],[3,' ']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'purchase']],[[6],[[6],[[7],[3,'item']],[3,'purchase']],[3,'text']]])
Z([3,'purchase-box'])
Z([a,z[65][1],[[6],[[6],[[7],[3,'item']],[3,'purchase']],[3,'text']],z[65][1]])
Z([[7],[3,'hasMore']])
Z([a,[3,'to-more '],z[54][2],z[54][3],z[54][4]])
Z([3,'toMore'])
Z([3,'more-text'])
Z([a,[[7],[3,'totalCount']]])
Z([3,'to-more-icon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'channel']],[1,'dp']],[1,'https://p1.meituan.net/ktv/19eb5a07-0163-43a9-8b22-602ba992087c.png@500h_500w_2e_1l'],[1,'https://p1.meituan.net/ktv/d5709be4-df65-4f94-bed6-6e692c9588e9.png@500h_500w_2e_1l']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_10=true;
var x=['./dz-async/wedding-product-shelf/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_10_1()
var bWG=_v()
_(r,bWG)
if(_oz(z,0,e,s,gg)){bWG.wxVkey=1
var oXG=_n('view')
_rz(z,oXG,'class',1,e,s,gg)
var oZG=_n('view')
_rz(z,oZG,'class',2,e,s,gg)
var f1G=_n('view')
_rz(z,f1G,'class',3,e,s,gg)
var c2G=_n('text')
_rz(z,c2G,'class',4,e,s,gg)
var h3G=_oz(z,5,e,s,gg)
_(c2G,h3G)
_(f1G,c2G)
var o4G=_n('view')
_rz(z,o4G,'class',6,e,s,gg)
var c5G=_n('view')
_rz(z,c5G,'class',7,e,s,gg)
var o6G=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
_(c5G,o6G)
var l7G=_n('text')
_rz(z,l7G,'class',10,e,s,gg)
var a8G=_oz(z,11,e,s,gg)
_(l7G,a8G)
_(c5G,l7G)
_(o4G,c5G)
var t9G=_n('view')
_rz(z,t9G,'class',12,e,s,gg)
var e0G=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
_(t9G,e0G)
var bAH=_n('text')
_rz(z,bAH,'class',15,e,s,gg)
var oBH=_oz(z,16,e,s,gg)
_(bAH,oBH)
_(t9G,bAH)
_(o4G,t9G)
_(f1G,o4G)
_(oZG,f1G)
var xCH=_n('view')
_rz(z,xCH,'class',17,e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,18,e,s,gg)){oDH.wxVkey=1
var fEH=_mz(z,'nav',['bind:changeTab',19,'channel',1,'lx',2,'poi',3,'tabList',4],[],e,s,gg)
_(oDH,fEH)
}
oDH.wxXCkey=1
oDH.wxXCkey=3
_(oZG,xCH)
var cFH=_n('view')
_rz(z,cFH,'class',24,e,s,gg)
var hGH=_v()
_(cFH,hGH)
var oHH=function(oJH,cIH,lKH,gg){
var tMH=_mz(z,'view',['class',27,'data-id',1,'data-url',2,'ontap',3],[],oJH,cIH,gg)
var eNH=_n('view')
_rz(z,eNH,'class',31,oJH,cIH,gg)
var oPH=_mz(z,'view',['class',32,'style',1],[],oJH,cIH,gg)
_(eNH,oPH)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,34,oJH,cIH,gg)){bOH.wxVkey=1
var xQH=_mz(z,'image',['class',35,'mode',1,'src',2],[],oJH,cIH,gg)
_(bOH,xQH)
}
bOH.wxXCkey=1
bOH.wxXCkey=3
_(tMH,eNH)
var oRH=_n('view')
_rz(z,oRH,'class',38,oJH,cIH,gg)
var cTH=_n('view')
_rz(z,cTH,'class',39,oJH,cIH,gg)
var hUH=_n('view')
_rz(z,hUH,'class',40,oJH,cIH,gg)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,41,oJH,cIH,gg)){oVH.wxVkey=1
var cWH=_n('text')
var oXH=_oz(z,42,oJH,cIH,gg)
_(cWH,oXH)
_(oVH,cWH)
}
var lYH=_n('text')
var aZH=_oz(z,43,oJH,cIH,gg)
_(lYH,aZH)
_(hUH,lYH)
oVH.wxXCkey=1
_(cTH,hUH)
_(oRH,cTH)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,44,oJH,cIH,gg)){fSH.wxVkey=1
var t1H=_n('view')
_rz(z,t1H,'class',45,oJH,cIH,gg)
var e2H=_v()
_(t1H,e2H)
var b3H=function(x5H,o4H,o6H,gg){
var c8H=_n('view')
_rz(z,c8H,'class',50,x5H,o4H,gg)
var h9H=_oz(z,51,x5H,o4H,gg)
_(c8H,h9H)
_(o6H,c8H)
return o6H
}
e2H.wxXCkey=2
_2z(z,48,b3H,oJH,cIH,gg,e2H,'tag','index','index')
_(fSH,t1H)
}
var o0H=_n('view')
_rz(z,o0H,'class',52,oJH,cIH,gg)
var cAI=_v()
_(o0H,cAI)
if(_oz(z,53,oJH,cIH,gg)){cAI.wxVkey=1
var lCI=_n('view')
_rz(z,lCI,'class',54,oJH,cIH,gg)
var aDI=_n('text')
_rz(z,aDI,'class',55,oJH,cIH,gg)
var tEI=_oz(z,56,oJH,cIH,gg)
_(aDI,tEI)
_(lCI,aDI)
var eFI=_n('text')
_rz(z,eFI,'class',57,oJH,cIH,gg)
var bGI=_oz(z,58,oJH,cIH,gg)
_(eFI,bGI)
_(lCI,eFI)
_(cAI,lCI)
}
var oBI=_v()
_(o0H,oBI)
if(_oz(z,59,oJH,cIH,gg)){oBI.wxVkey=1
var oHI=_n('view')
_rz(z,oHI,'class',60,oJH,cIH,gg)
var xII=_oz(z,61,oJH,cIH,gg)
_(oHI,xII)
_(oBI,oHI)
}
cAI.wxXCkey=1
oBI.wxXCkey=1
_(oRH,o0H)
var oJI=_n('view')
_rz(z,oJI,'class',62,oJH,cIH,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,63,oJH,cIH,gg)){fKI.wxVkey=1
var hMI=_n('view')
_rz(z,hMI,'class',64,oJH,cIH,gg)
var oNI=_oz(z,65,oJH,cIH,gg)
_(hMI,oNI)
_(fKI,hMI)
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,66,oJH,cIH,gg)){cLI.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',67,oJH,cIH,gg)
var oPI=_oz(z,68,oJH,cIH,gg)
_(cOI,oPI)
_(cLI,cOI)
}
fKI.wxXCkey=1
cLI.wxXCkey=1
_(oRH,oJI)
fSH.wxXCkey=1
_(tMH,oRH)
_(lKH,tMH)
return lKH
}
hGH.wxXCkey=4
_2z(z,25,oHH,e,s,gg,hGH,'item','index','{{item.itemId}}')
_(oZG,cFH)
_(oXG,oZG)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,69,e,s,gg)){xYG.wxVkey=1
var lQI=_mz(z,'view',['class',70,'ontap',1],[],e,s,gg)
var aRI=_n('view')
_rz(z,aRI,'class',72,e,s,gg)
var tSI=_oz(z,73,e,s,gg)
_(aRI,tSI)
_(lQI,aRI)
var eTI=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(lQI,eTI)
_(xYG,lQI)
}
xYG.wxXCkey=1
xYG.wxXCkey=3
_(bWG,oXG)
}
bWG.wxXCkey=1
bWG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dz-async/wedding-product-shelf/index.wxml'] = [$gwx6_XC_10, './dz-async/wedding-product-shelf/index.wxml'];else __wxAppCode__['dz-async/wedding-product-shelf/index.wxml'] = $gwx6_XC_10( './dz-async/wedding-product-shelf/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dz-async/wedding-product-shelf/index.wxss'] = setCssToHead([".",[1],"wedding-product-shelf-info{background-color:#fff;display:flex;flex-direction:column;margin-top:",[0,20],";min-height:",[0,60],";padding-bottom:",[0,20],";padding-top:",[0,40],"}\n.",[1],"wedding-product-shelf-title{align-items:center;display:flex;height:",[0,88],";padding-left:",[0,40],";position:relative}\n.",[1],"wedding-product-shelf-title .",[1],"title{color:#111;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,36],"}\n.",[1],"wedding-product-shelf-tags{flex:1;padding-right:",[0,40],";text-align:right}\n.",[1],"wedding-product-shelf-tags .",[1],"wedding-product-shelf-tag{align-items:center;display:inline-flex;margin-left:",[0,20],"}\n.",[1],"wedding-product-shelf-tags .",[1],"wedding-product-shelf-tag .",[1],"tag-name{color:#ccc;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],"}\n.",[1],"wedding-product-shelf-tags .",[1],"wedding-product-shelf-tag .",[1],"buy-icon{height:",[0,20],";width:",[0,20],"}\n.",[1],"shelf-filter-nav-wrapper.",[1],"navBarFixed{background:#fff;left:0;padding-bottom:",[0,20],";position:fixed;right:0;top:0;z-index:999}\n.",[1],"weddingProductShelfNav{border:none;overflow-x:scroll;overflow-y:hidden;padding:",[0,20]," ",[0,20]," 0 ",[0,34],";white-space:nowrap}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"weddingProductShelfNav .",[1],"navTag{background:#f0f0f0;border-radius:",[0,28],";color:#111;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,26],";letter-spacing:0;line-height:",[0,28],";margin-bottom:",[0,10],";margin-left:",[0,10],";padding:",[0,14]," ",[0,28],";text-align:center;width:fit-content}\n.",[1],"weddingProductShelfNav .",[1],"navTag.",[1],"active{background:rgba(0,187,188,.1);color:#00bbbc}\n.",[1],"weddingProductShelfNav .",[1],"navTag.",[1],"active:before{border:",[0,1]," solid #ffc300;border-radius:",[0,30],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;pointer-events:none;position:absolute;top:0;transform:scale(.5);transform-origin:0 0;width:200%}\n.",[1],"wedding-product-shelf-list{padding:0 ",[0,26],"}\n.",[1],"shelves-item{border:",[0,2]," solid #e1e1e1;border-radius:",[0,20],";box-sizing:border-box;display:inline-block;margin:2%;vertical-align:middle;width:",[0,320],"}\n.",[1],"shelves-item:nth-child(2n+1){margin-right:",[0,14],"}\n.",[1],"shelves-item .",[1],"shelves-img-wrap{border-radius:",[0,20],";border-bottom-left-radius:0;border-bottom-right-radius:0;overflow:hidden;position:relative}\n.",[1],"shelves-item .",[1],"shelves-img-wrap .",[1],"shelves-img{background-size:cover;padding-bottom:67%}\n.",[1],"shelves-item .",[1],"shelves-img-wrap .",[1],"shelves-tag-img{height:",[0,40],";left:0;position:absolute;top:0;width:100%}\n.",[1],"shelves-item .",[1],"shelves-img-wrap .",[1],"recent-bought-wrap{background-image:linear-gradient(90deg,#040404,#161616 42%,transparent 90%);bottom:0;left:0;position:absolute;width:100%}\n.",[1],"shelves-item .",[1],"shelves-img-wrap .",[1],"recent-bought{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAAAXNSR0IArs4c6QAAApRJREFUSA29ls9LFVEUx50IJTBBsoWJQoFt2vgHJBQSEQiBy/6AwP3b+S+4bhG0aiMoUlS0aPOWLRIUchEJgliLKAyC6Id4+3zvnHub93zz7h2TvvB958w93/M9786beTMDA/8ZRc4859x5dHfgLTgFL0HhI9yDr+DLoii+EU8OBk3AR/AnTEEaaSdONJHGFvwOhR/wObwPr8MrRuVaU00aQT2t7KGIh+BjKBzChzCcwlofaUyrHkEeQ7UNoYBoRWrwBd4M67lRPdZLcCt9+xAsSQU+wek6MbUXYp/6tHkQ3FJPHQWJfsNfcLanyBapeyQ0s4jkJc/jX57FNSgs9zNSrZQ5l6FbNu1ah5bFSSt8JY52FHscmDZn4ChaeQqTsjpjfnctrnPzHlj+z8G81qszwkD9iwhPynCqn0/Nzc8IAy/b4tapjirNNs0zzPAXwQHn+AgO5gzUD2IYS+nRDUJ5+58q7FCDjuBhysDq+tMW2hilhspT3n83Q9MOFMblkgK6MfhWDUCxdii1cYnAjnzDDvdtyPEbtMd0rr7PLN+A2/Aa7LfT4OlnhIFtmoT5MqQ/GwwNnu3oynZn/Kad2yWejYWMBP1FGE7vJnl8qMsL7kJhpsOOhQ2/7NxiRyHjgD4N1TBd7cOhhXwRChthLUYW53ypfFI0fmrTW8DqML0t6KkjzMVB1YTCqi8794Z4rlprkqsXykNYre2lOAy3pAKvYdZtUjVUj/USvFfcdVUXc0RTcFtq8AHeg/FCiMKuRBrTqkeQh97w0kA4Ap/BAF0QLXgVxuHKbU01aQLUO5Ke1KWgaQG+Cy4W9RTfMyqvQtqFLptmhxjoXroNH8D3MLwOkvpca6pJ0+gezv4mGF8Qsxsqwj9d3DG0XlfmvwAAAABJRU5ErkJggg\x3d\x3d) 5% 50% no-repeat;background-size:",[0,20],";color:#fff;font-size:",[0,20],";line-height:",[0,32],";padding:0 ",[0,37]," 0 ",[0,41],"}\n.",[1],"shelves-item .",[1],"shelves-img-wrap .",[1],"shelves-selection-tag{background-image:url(\x22https://p0.meituan.net/scarlett/8a6bc74d108593f397c9a7588faff25633059.png\x22);background-size:100% 100%;height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap{border-radius:0 0 ",[0,14]," ",[0,14],";box-sizing:border-box;display:flex;flex:1;flex-direction:column;padding:",[0,12]," ",[0,16]," ",[0,18],";position:relative}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-base-info-wrap .",[1],"shelves-name{color:#222;font-family:PingFangSC-Medium;font-size:",[0,30],";letter-spacing:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-item-tag-wrapper{display:flex;flex-wrap:nowrap;height:",[0,30],";line-height:",[0,30],";margin-top:",[0,4],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-item-tag-wrapper .",[1],"item-tag{border-left:",[0,2]," solid #e5e5e5;color:#777;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,26],";margin-left:",[0,4],";padding-left:",[0,4],"}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-item-tag-wrapper .",[1],"item-tag:first-child{border-left:none;margin-left:0}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-base-info-wrap .",[1],"detail-box{color:#777;display:flex;font-size:",[0,22],";justify-content:flex-end;line-height:",[0,24],";margin-top:",[0,10],";white-space:nowrap}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-base-info-wrap .",[1],"detail-box .",[1],"efficacy-text{flex:1;margin-right:",[0,4],";overflow:hidden;text-overflow:ellipsis;width:0}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-base-info-wrap .",[1],"detail-box .",[1],"already-sold{text-align:right}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box{align-items:center;display:flex;flex:1;flex-wrap:nowrap;height:",[0,33],";line-height:",[0,33],";overflow:hidden;padding:",[0,18]," 0 0;width:100%}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"cur-price{display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,32],";font-weight:700}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"cur-price.",[1],"mt{border-color:#00bbbc;color:#00bbbc}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"cur-price.",[1],"dp{border-color:rgba(255,102,51,.6);color:#f63}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"cur-price .",[1],"label{margin-right:",[0,2],"}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"pre-price{align-items:flex-end;color:#777;display:flex;flex:1;font-size:",[0,22],";line-height:",[0,26],";margin:0 ",[0,8]," 0 0}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"pre-price .",[1],"price-num{text-decoration:line-through}\n.",[1],"shelves-item .",[1],"shelves-detail-wrap .",[1],"shelves-price-box .",[1],"discounts{align-items:center;background:#fff5f4;border:1px solid #fed1ce;border-radius:",[0,4],";color:#ff4a4a;display:inline-flex;font-size:",[0,22],";height:",[0,32],";line-height:",[0,32],";margin-left:",[0,4],";opacity:.7;padding:0 ",[0,8],";position:relative;white-space:nowrap}\n.",[1],"shelves-sale-box{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],";margin-top:",[0,16],"}\n.",[1],"shelves-sale-box .",[1],"sale-box{display:inline-block}\n.",[1],"shelves-sale-box .",[1],"purchase-box{display:inline-block;float:right}\n.",[1],"to-more{align-items:center;border:",[0,2]," solid;border-radius:",[0,41],";box-sizing:border-box;display:flex;font-family:PingFangSC-Regular;font-size:",[0,28],";height:",[0,80],";justify-content:center;line-height:",[0,80],";margin:",[0,30]," auto;text-align:center;width:",[0,660],"}\n.",[1],"to-more .",[1],"to-more-icon{height:",[0,22],";margin-left:",[0,12],";width:",[0,12],"}\n.",[1],"to-more.",[1],"dp{border-color:#f63;color:#f63}\n.",[1],"to-more.",[1],"mt{border-color:#00bbbc;color:#00bbbc}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./dz-async/wedding-product-shelf/index.wxss:1:1044)",{path:"./dz-async/wedding-product-shelf/index.wxss"});
}